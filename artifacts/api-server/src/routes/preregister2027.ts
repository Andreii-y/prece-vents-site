import { Router, type IRouter } from "express";
import { db, preRegistrations2027Table } from "@workspace/db";
import { sql } from "drizzle-orm";
import { Resend } from "resend";
import { z } from "zod";

const router: IRouter = Router();

const preRegistrationSchema = z.object({
  full_name: z.string().trim().min(2),
  email: z.string().trim().email(),
  mobile_number: z.string().trim().min(1),
  registrant_type: z.enum(["speaker", "sponsor", "exhibitor", "delegate"]),
});

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

router.post("/preregister-2027", async (req, res): Promise<void> => {
  const parsed = preRegistrationSchema.safeParse(req.body);

  if (!parsed.success) {
    req.log.warn(
      { errors: parsed.error.message },
      "Invalid 2027 pre-registration body",
    );
    res.status(400).json({ error: "Please check the required fields." });
    return;
  }

  const data = parsed.data;
  const existing = await db
    .select({ id: preRegistrations2027Table.id })
    .from(preRegistrations2027Table)
    .where(
      sql`lower(${preRegistrations2027Table.email}) = lower(${data.email})`,
    )
    .limit(1);

  if (existing.length > 0) {
    req.log.info(
      { email: data.email },
      "Duplicate 2027 pre-registration attempt",
    );
    res.status(409).json({
      error: "This email address is already registered for 2027 updates.",
    });
    return;
  }

  const [inserted] = await db
    .insert(preRegistrations2027Table)
    .values(data)
    .returning();

  req.log.info(
    { id: inserted.id, registrant_type: inserted.registrant_type },
    "New 2027 pre-registration",
  );

  const resendApiKey = process.env["RESEND_API_KEY"];
  const notifyEmails = process.env["NOTIFY_EMAILS"];

  if (resendApiKey && notifyEmails) {
    const recipients = notifyEmails
      .split(",")
      .map((email) => email.trim())
      .filter(Boolean)
      .filter((email) => email.toLowerCase() !== "achinachristian@gmail.com");

    if (recipients.length > 0) {
      try {
        const resend = new Resend(resendApiKey);

        await resend.emails.send({
          from: "Philippine Renewable Event Registration <notifications@prece-vents.ph>",
          to: recipients,
          subject: `New 2027 Pre-Registration: ${inserted.full_name} (${inserted.registrant_type})`,
          html: `
            <h2>New Pre-Registration — 5th Philippine Renewable Energy Conference 2027</h2>
            <table cellpadding="8" style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">
              <tr><td><strong>Full Name</strong></td><td>${escapeHtml(inserted.full_name)}</td></tr>
              <tr><td><strong>Email Address</strong></td><td>${escapeHtml(inserted.email)}</td></tr>
              <tr><td><strong>Mobile Number</strong></td><td>${escapeHtml(inserted.mobile_number ?? "—")}</td></tr>
              <tr><td><strong>Interested As</strong></td><td style="text-transform:capitalize">${escapeHtml(inserted.registrant_type)}</td></tr>
              <tr><td><strong>Submitted At</strong></td><td>${inserted.created_at.toISOString()}</td></tr>
            </table>
          `,
        });

        req.log.info(
          { id: inserted.id, recipients },
          "2027 pre-registration notification email sent",
        );
      } catch (error) {
        req.log.error(
          { err: error, id: inserted.id },
          "Failed to send 2027 pre-registration notification email",
        );
      }
    }
  } else {
    req.log.debug(
      "RESEND_API_KEY or NOTIFY_EMAILS not set — skipping 2027 notification email",
    );
  }

  res.status(201).json({
    id: inserted.id,
    message: "Your interest has been registered.",
  });
});

export default router;