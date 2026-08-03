import { Router, type IRouter } from "express";
import { db, registrationsTable } from "@workspace/db";
import { sql } from "drizzle-orm";
import {
  CreateRegistrationBody,
  CreateRegistrationResponse,
  ListRegistrationsResponseItem,
  ListRegistrationsResponse,
  GetRegistrationStatsResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

// POST /api/register — submit event registration
router.post("/register", async (req, res): Promise<void> => {
  const parsed = CreateRegistrationBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid registration body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const data = parsed.data;

  // Check for duplicate email
  const existing = await db
    .select({ id: registrationsTable.id })
    .from(registrationsTable)
    .where(sql`lower(${registrationsTable.email}) = lower(${data.email})`)
    .limit(1);

  if (existing.length > 0) {
    req.log.info({ email: data.email }, "Duplicate registration attempt");
    res.status(409).json({ error: "This email address is already registered." });
    return;
  }

  const [inserted] = await db
    .insert(registrationsTable)
    .values({
      prescreen_answer: data.prescreen_answer,
      full_name: data.full_name,
      job_title: data.job_title,
      company_name: data.company_name,
      email: data.email,
      mobile_number: data.mobile_number,
      inquiry_type: data.inquiry_type,
    })
    .returning();

  req.log.info({ id: inserted.id, inquiry_type: inserted.inquiry_type }, "New registration");

  const validated = CreateRegistrationResponse.parse({
    ...inserted,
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
      created_at: r.created_at.toISOString(),
    }))
  );
  res.json(validated);
});

// GET /api/registrations/stats — aggregate counts
router.get("/registrations/stats", async (req, res): Promise<void> => {
  const rows = await db
    .select({
      inquiry_type: registrationsTable.inquiry_type,
      prescreen_answer: registrationsTable.prescreen_answer,
    })
    .from(registrationsTable);

  const total = rows.length;

  const by_inquiry_type: Record<string, number> = {};
  const by_prescreen_answer: Record<string, number> = {};

  for (const row of rows) {
    by_inquiry_type[row.inquiry_type] = (by_inquiry_type[row.inquiry_type] ?? 0) + 1;
    by_prescreen_answer[row.prescreen_answer] = (by_prescreen_answer[row.prescreen_answer] ?? 0) + 1;
  }

  const validated = GetRegistrationStatsResponse.parse({ total, by_inquiry_type, by_prescreen_answer });
  res.json(validated);
});

export default router;
