import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";
import { Resend } from "https://esm.sh/resend@4.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface AppointmentRequest {
  name: string;
  email: string;
  phone: string;
  company?: string;
  date: string;
  timeSlot: string;
  inquiryType: string;
  message?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log("Received booking request");
    
    const appointmentData: AppointmentRequest = await req.json();
    console.log("Appointment data:", { ...appointmentData, email: "***" });

    // Validate required fields
    if (!appointmentData.name || !appointmentData.email || !appointmentData.phone || 
        !appointmentData.date || !appointmentData.timeSlot || !appointmentData.inquiryType) {
      console.error("Missing required fields");
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Save appointment to database
    console.log("Saving appointment to database");
    const { data: appointment, error: dbError } = await supabase
      .from("appointments")
      .insert({
        name: appointmentData.name,
        email: appointmentData.email,
        phone: appointmentData.phone,
        company: appointmentData.company,
        date: appointmentData.date,
        time_slot: appointmentData.timeSlot,
        inquiry_type: appointmentData.inquiryType,
        message: appointmentData.message,
        status: "pending",
      })
      .select()
      .single();

    if (dbError) {
      console.error("Database error:", dbError);
      return new Response(
        JSON.stringify({ error: "Failed to save appointment", details: dbError.message }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    console.log("Appointment saved successfully:", appointment.id);

    // Format date for email
    const formattedDate = new Date(appointmentData.date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Send confirmation email to user
    console.log("Sending confirmation email to user");
    const userEmailResponse = await resend.emails.send({
      from: "Best HR Solutions <onboarding@resend.dev>",
      to: [appointmentData.email],
      subject: "Appointment Confirmation – Best HR Solutions Pvt. Ltd.",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Appointment Confirmation</h2>
          <p>Dear ${appointmentData.name},</p>
          <p>Thank you for booking a consultation with Best HR Solutions Pvt. Ltd.</p>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #333;">Your Appointment Details:</h3>
            <p><strong>🗓️ Date:</strong> ${formattedDate}</p>
            <p><strong>🕒 Time:</strong> ${appointmentData.timeSlot}</p>
            <p><strong>📋 Inquiry Type:</strong> ${appointmentData.inquiryType}</p>
            <p><strong>📍 Meeting Link:</strong> <a href="https://calendar.app.google/TDh7HKfhHfkBV8tJ6" style="color: #0066cc;">Join Google Meet</a></p>
          </div>
          
          <p>If you have any questions, please contact us at <a href="mailto:hr@hera.com.np">hr@hera.com.np</a> or call <strong>+977-9829997364</strong>.</p>
          
          <p>Best regards,<br>
          <strong>Best HR Solutions Pvt. Ltd.</strong><br>
          <a href="https://hrsolutions.com.np">https://hrsolutions.com.np</a></p>
        </div>
      `,
    });

    console.log("User email sent:", userEmailResponse);

    // Send notification email to admin
    console.log("Sending notification email to admin");
    const adminEmailResponse = await resend.emails.send({
      from: "Appointment System <onboarding@resend.dev>",
      to: ["hr@hera.com.np"],
      subject: "New Appointment Booking",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">New Appointment Booking</h2>
          <p>A new appointment has been booked through the website.</p>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #333;">Appointment Details:</h3>
            <p><strong>Name:</strong> ${appointmentData.name}</p>
            <p><strong>Email:</strong> ${appointmentData.email}</p>
            <p><strong>Phone:</strong> ${appointmentData.phone}</p>
            ${appointmentData.company ? `<p><strong>Company:</strong> ${appointmentData.company}</p>` : ''}
            <p><strong>Date:</strong> ${formattedDate}</p>
            <p><strong>Time:</strong> ${appointmentData.timeSlot}</p>
            <p><strong>Inquiry Type:</strong> ${appointmentData.inquiryType}</p>
            ${appointmentData.message ? `<p><strong>Message:</strong><br>${appointmentData.message}</p>` : ''}
          </div>
          
          <p><strong>Meeting Link:</strong> <a href="https://calendar.app.google/TDh7HKfhHfkBV8tJ6">https://calendar.app.google/TDh7HKfhHfkBV8tJ6</a></p>
        </div>
      `,
    });

    console.log("Admin email sent:", adminEmailResponse);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Appointment booked successfully",
        appointmentId: appointment.id
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in book-appointment function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
