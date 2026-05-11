import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";
import { Resend } from "https://esm.sh/resend@4.0.0";
import { z } from "https://esm.sh/zod@3.23.8";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const ALLOWED_TIME_SLOTS = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
  "5:00 PM", "6:00 PM", "7:00 PM",
];

const ALLOWED_INQUIRY_TYPES = [
  "Business Inquiry",
  "Apply for Vacancy",
  "Franchise Opportunity",
  "Worker Registration",
  "Partnership Proposal",
  "Recruitment Services",
  "Legal Consultation",
  "Other",
];

const today = new Date();
today.setHours(0, 0, 0, 0);
const maxDate = new Date();
maxDate.setMonth(maxDate.getMonth() + 6);

const AppointmentSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(5).max(30).regex(/^[+\d\s().-]+$/),
  company: z.string().trim().max(150).optional().or(z.literal("")),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  timeSlot: z.enum(ALLOWED_TIME_SLOTS as [string, ...string[]]),
  inquiryType: z.enum(ALLOWED_INQUIRY_TYPES as [string, ...string[]]),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
});

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const raw = await req.json();
    const parsed = AppointmentSchema.safeParse(raw);
    if (!parsed.success) {
      return new Response(
        JSON.stringify({ error: "Invalid input" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }
    const data = parsed.data;

    // Validate date range
    const bookingDate = new Date(data.date + "T00:00:00");
    if (isNaN(bookingDate.getTime()) || bookingDate < today || bookingDate > maxDate) {
      return new Response(
        JSON.stringify({ error: "Invalid date" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { data: appointment, error: dbError } = await supabase
      .from("appointments")
      .insert({
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company || null,
        date: data.date,
        time_slot: data.timeSlot,
        inquiry_type: data.inquiryType,
        message: data.message || null,
        status: "pending",
      })
      .select()
      .single();

    if (dbError) {
      console.error("Database error:", dbError);
      return new Response(
        JSON.stringify({ error: "Failed to save appointment" }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    const formattedDate = bookingDate.toLocaleDateString("en-US", {
      weekday: "long", year: "numeric", month: "long", day: "numeric",
    });

    const safe = {
      name: escapeHtml(data.name),
      email: escapeHtml(data.email),
      phone: escapeHtml(data.phone),
      company: data.company ? escapeHtml(data.company) : "",
      timeSlot: escapeHtml(data.timeSlot),
      inquiryType: escapeHtml(data.inquiryType),
      message: data.message ? escapeHtml(data.message) : "",
      date: escapeHtml(formattedDate),
    };

    try {
      const FROM_ADDRESS = Deno.env.get("RESEND_FROM") || "Best HR Solutions <noreply@hrsolutions.com.np>";
      const ADMIN_EMAIL = "admin@hrsolutions.com.np";

      await resend.emails.send({
        from: FROM_ADDRESS,
        to: [data.email],
        subject: "Appointment Confirmation – Best HR Solutions Pvt. Ltd.",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2>Appointment Confirmation</h2>
            <p>Dear ${safe.name},</p>
            <p>Thank you for booking a consultation with Best HR Solutions Pvt. Ltd.</p>
            <div style="background-color:#f5f5f5;padding:20px;border-radius:8px;margin:20px 0;">
              <h3 style="margin-top:0;">Your Appointment Details:</h3>
              <p><strong>Date:</strong> ${safe.date}</p>
              <p><strong>Time:</strong> ${safe.timeSlot}</p>
              <p><strong>Inquiry Type:</strong> ${safe.inquiryType}</p>
              <p><strong>Meeting Link:</strong> <a href="https://calendar.app.google/TDh7HKfhHfkBV8tJ6">Join Google Meet</a></p>
            </div>
            <p>Contact: hr@hera.com.np or +977-9829997364</p>
            <p>Best regards,<br><strong>Best HR Solutions Pvt. Ltd.</strong></p>
          </div>
        `,
      });

      const adminResult = await resend.emails.send({
        from: FROM_ADDRESS,
        to: [ADMIN_EMAIL],
        reply_to: data.email,
        subject: `New Appointment Booking – ${safe.name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2>New Appointment Booking</h2>
            <div style="background-color:#f5f5f5;padding:20px;border-radius:8px;margin:20px 0;">
              <p><strong>Name:</strong> ${safe.name}</p>
              <p><strong>Email:</strong> ${safe.email}</p>
              <p><strong>Phone:</strong> ${safe.phone}</p>
              ${safe.company ? `<p><strong>Company:</strong> ${safe.company}</p>` : ""}
              <p><strong>Date:</strong> ${safe.date}</p>
              <p><strong>Time:</strong> ${safe.timeSlot}</p>
              <p><strong>Inquiry Type:</strong> ${safe.inquiryType}</p>
              ${safe.message ? `<p><strong>Message:</strong><br>${safe.message}</p>` : ""}
            </div>
          </div>
        `,
      });
      console.log("Admin notification result:", JSON.stringify(adminResult));
    } catch (emailErr) {
      console.error("Email send error:", emailErr);
      // Don't fail the booking if email fails
    }

    return new Response(
      JSON.stringify({ success: true, message: "Appointment booked successfully", appointmentId: appointment.id }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error) {
    console.error("Error in book-appointment function:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
