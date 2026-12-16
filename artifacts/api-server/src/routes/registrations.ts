import { Router, type IRouter } from "express";
import { db, registrationsTable } from "@workspace/db";
import { sql } from "drizzle-orm";
import { Resend } from "resend";
import {
  CreateRegistrationBody,
  CreateRegistrationResponse,
  ListRegistrationsResponse,
  GetRegistrationStatsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

const APPROVED_PROMO_CODES = ["CO FESSIA", "C/O PHILRECA"];

function normalizePromoCode(code: string): string {
  return code.trim().replace(/\s+/g, " ").toUpperCase();
}

function isApprovedPromoCode(code?: string): boolean {
  if (!code) return false;

  const normalized = normalizePromoCode(code);
  if (!normalized || normalized === "N/A") return false;

  return APPROVED_PROMO_CODES.some(
    (approvedCode) => normalizePromoCode(approvedCode) === normalized,
  );
}

// POST /api/register — submit event registration
router.post("/register", async (req, res): Promise<void> => {
  const parsed = CreateRegistrationBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid registration body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const data = parsed.data;
  const submittedPromoCode = data.promo_code?.trim();
  const promoCode =
    submittedPromoCode &&
    normalizePromoCode(submittedPromoCode) !== "N/A"
      ? data.promo_code
      : null;
  const promoCodeValid = isApprovedPromoCode(data.promo_code);

  // Check for duplicate email
  const existing = await db
    .select({ id: registrationsTable.id })
    .from(registrationsTable)
    .where(sql`lower(${registrationsTable.email}) = lower(${data.email})`)
    .limit(1);

  if (existing.length > 0) {
    req.log.info({ email: data.email }, "Duplicate registration attempt");
    res
      .status(409)
      .json({ error: "This email address is already registered." });
    return;
  }

  const edition = data.edition ?? 2027;

  const [inserted] = await db
    .insert(registrationsTable)
    .values({
      edition,
      company_name: data.company_name,
      company_office_number: data.company_office_number,
      company_address: data.company_address,
      company_email: data.company_email,
      industry: data.industry,
      full_name: data.full_name,
      job_title: data.job_title,
      mobile_number: data.mobile_number,
      email: data.email,
      registration_type: data.registration_type,
      registration_type_other: data.registration_type_other ?? null,
      promo_code: promoCode,
      promo_code_valid: promoCodeValid,
      re_usage: data.re_usage,
      re_solutions: data.re_solutions,
      re_recommendations: data.re_recommendations,
    })
    .returning();

  req.log.info(
    {
      id: inserted.id,
      edition: inserted.edition,
      registration_type: inserted.registration_type,
    },
    "New registration",
  );

  // Send notification email — fire-and-forget, never block the 201 response
  const resendApiKey = process.env["RESEND_API_KEY"];
  const notifyEmails = process.env["NOTIFY_EMAILS"];

  if (resendApiKey && notifyEmails) {
    const recipients = notifyEmails
      .split(",")
      .map((e) => e.trim())
      .filter(Boolean)
      .filter((email) => email.toLowerCase() !== "achinachristian@gmail.com");

    if (recipients.length > 0) {
      try {
        const resend = new Resend(resendApiKey);

        await resend.emails.send({
          from: "Philippine Renewable Event Registration <notifications@prece-vents.ph>",
          to: recipients,
          subject: `[${inserted.edition} Edition] New PhREC Registration: ${inserted.full_name} (${inserted.registration_type})`,
          html: `
            <h2>New Registration [${inserted.edition} Edition] — Philippine Renewable Energy Conference</h2>
            <table cellpadding="8" style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">
              <tr><td><strong>Edition</strong></td><td>${inserted.edition}</td></tr>
              <tr><td><strong>Full Name</strong></td><td>${inserted.full_name}</td></tr>
              <tr><td><strong>Job Title</strong></td><td>${inserted.job_title}</td></tr>
              <tr><td><strong>Company</strong></td><td>${inserted.company_name}</td></tr>
              <tr><td><strong>Company Office #</strong></td><td>${inserted.company_office_number}</td></tr>
              <tr><td><strong>Company Address</strong></td><td>${inserted.company_address}</td></tr>
              <tr><td><strong>Company Email</strong></td><td>${inserted.company_email}</td></tr>
              <tr><td><strong>Industry</strong></td><td>${inserted.industry}</td></tr>
              <tr><td><strong>Personal Email</strong></td><td>${inserted.email}</td></tr>
              <tr><td><strong>Mobile</strong></td><td>${inserted.mobile_number}</td></tr>
              <tr><td><strong>Registration Type</strong></td><td style="text-transform:capitalize">${inserted.registration_type}${inserted.registration_type_other ? ` (${inserted.registration_type_other})` : ""}</td></tr>
              <tr><td><strong>Access/Promo Code</strong></td><td>${inserted.promo_code || "—"}</td></tr>
              <tr><td><strong>Valid Code?</strong></td><td>${inserted.promo_code_valid ? "Yes" : "No"}</td></tr>
              <tr><td><strong>Uses Renewable Energy?</strong></td><td>${inserted.re_usage}</td></tr>
              <tr><td><strong>RE Solutions Needed/Recommended</strong></td><td>${inserted.re_solutions}</td></tr>
              <tr><td><strong>Referral Recommendation</strong></td><td>${inserted.re_recommendations}</td></tr>
              <tr><td><strong>Registered At</strong></td><td>${inserted.created_at.toISOString()}</td></tr>
            </table>
          `,
        });

        req.log.info(
          { id: inserted.id, recipients },
          "Notification email sent",
        );
      } catch (emailErr) {
        // Never fail the registration because of an email error
        req.log.error(
          { err: emailErr, id: inserted.id },
          "Failed to send notification email",
        );
      }
    }
  } else {
    req.log.debug(
      "RESEND_API_KEY or NOTIFY_EMAILS not set — skipping notification email",
    );
  }

  const validated = CreateRegistrationResponse.parse({
    ...inserted,
    registration_type_other: inserted.registration_type_other ?? undefined,
    promo_code: inserted.promo_code ?? undefined,
    created_at: inserted.created_at.toISOString(),
  });
  res.status(201).json(validated);
});

// GET /api/registrations — list all registrations (internal; add auth before exposing publicly)
router.get("/registrations", async (req, res): Promise<void> => {
  const rows = await db
    .select()
    .from(registrationsTable)
    .orderBy(sql`${registrationsTable.created_at} desc`);

  const validated = ListRegistrationsResponse.parse(
    rows.map((r) => ({
      ...r,
      registration_type_other: r.registration_type_other ?? undefined,
      promo_code: r.promo_code ?? undefined,
      created_at: r.created_at.toISOString(),
    })),
  );
  res.json(validated);
});

// GET /api/registrations/stats — aggregate counts
router.get("/registrations/stats", async (req, res): Promise<void> => {
  const rows = await db
    .select({
      registration_type: registrationsTable.registration_type,
      re_usage: registrationsTable.re_usage,
    })
    .from(registrationsTable);

  const total = rows.length;

  const by_registration_type: Record<string, number> = {};
  const by_re_usage: Record<string, number> = {};

  for (const row of rows) {
    by_registration_type[row.registration_type] =
      (by_registration_type[row.registration_type] ?? 0) + 1;
    by_re_usage[row.re_usage] = (by_re_usage[row.re_usage] ?? 0) + 1;
  }

  const validated = GetRegistrationStatsResponse.parse({
    total,
    by_registration_type,
    by_re_usage,
  });
  res.json(validated);
});

export default router;
