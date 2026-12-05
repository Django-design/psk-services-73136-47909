// Saves every enquiry to Supabase AND emails it to the team through Web3Forms.
// A lead counts as received if EITHER succeeds, so one service being down never loses a lead.
import { supabase } from "@/integrations/supabase/client";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
// Web3Forms access keys are public by design (they only allow sending to your own verified inbox).
// Override with VITE_WEB3FORMS_ACCESS_KEY if you ever rotate the key.
const ACCESS_KEY: string =
  (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined) || "2b5b7aef-7fc0-4027-a9ab-5d34c5afb9c4";

export interface LeadRow {
  company_name: string;
  contact_name: string;
  email: string;
  phone: string | null;
  destination_country: string;
  industry: string;
  headcount: string;
  timeline: string;
  skill_tier: string;
  message: string;
}

const sendEmail = async (row: LeadRow, subject: string): Promise<boolean> => {
  try {
    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject,
        from_name: "Best HR Solutions website",
        // "name" and "email" are used by Web3Forms as the reply-to, so you can answer the lead directly
        name: row.contact_name,
        email: row.email,
        phone: row.phone ?? "",
        company: row.company_name,
        country: row.destination_country,
        sector_or_service: row.industry,
        workers_or_team_size: row.headcount,
        timeline: row.timeline,
        skill_level: row.skill_tier,
        page: typeof window !== "undefined" ? window.location.href : "",
        message: row.message,
        botcheck: false,
      }),
    });
    const data = await res.json().catch(() => null);
    return res.ok && !!data?.success;
  } catch (err) {
    console.error("Web3Forms request failed", err);
    return false;
  }
};

export const submitLead = async (row: LeadRow, subject: string): Promise<boolean> => {
  const [db, mail] = await Promise.allSettled([
    supabase.from("manpower_inquiries").insert(row),
    sendEmail(row, subject),
  ]);
  const dbOk = db.status === "fulfilled" && !db.value.error;
  const mailOk = mail.status === "fulfilled" && mail.value;
  if (!dbOk) console.error("Lead was not saved to the database", db.status === "fulfilled" ? db.value.error : db.reason);
  if (!mailOk) console.error("Lead email was not sent through Web3Forms");
  return dbOk || mailOk;
};
