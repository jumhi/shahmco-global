import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY") ?? "";
const RESEND_API_URL = "https://api.resend.com/emails";

interface FormData {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
  to: string;
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const body: FormData = await req.json();
    const { name, email, company, service, message, to } = body;

    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const htmlTemplate = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body { font-family: 'DM Sans', 'Segoe UI', sans-serif; background: #f5f5f5; color: #333; }.container { max-width: 640px; margin: 0 auto; background: #fff; padding: 40px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }.header { border-bottom: 2px solid #C9A432; padding-bottom: 20px; margin-bottom: 30px; }.header h1 { color: #C9A432; margin: 0; font-size: 24px; }.header p { color: #666; margin: 5px 0 0; font-size: 12px; }.field { margin-bottom: 18px; }.field-label { font-weight: 600; color: #C9A432; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 5px; }.field-value { color: #555; line-height: 1.6; }.message-box { background: #f9f9f9; border-left: 3px solid #C9A432; padding: 15px; border-radius: 4px; }.footer { border-top: 1px solid #eee; padding-top: 20px; font-size: 12px; color: #999; text-align: center; }.footer p { margin: 5px 0; }</style></head><body><div class="container"><div class="header"><h1>SHAHMCO GLOBAL</h1><p>New Client Enquiry</p></div><div class="content"><div class="field"><div class="field-label">From</div><div class="field-value"><strong>${name}</strong> &lt;${email}&gt;</div></div><div class="field"><div class="field-label">Company</div><div class="field-value">${company || "Not provided"}</div></div><div class="field"><div class="field-label">Service</div><div class="field-value">${service || "General"}</div></div><div class="field"><div class="field-label">Message</div><div class="message-box">${message.replace(/\n/g, "<br>")}</div></div></div><div class="footer"><p>Reply to: ${email}</p></div></div></body></html>`;

    const resendResponse = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "noreply@shahmco.com",
        to: to || "info@shahmco.com",
        subject: `New Enquiry: ${name}`,
        html: htmlTemplate,
        reply_to: email,
      }),
    });

    if (!resendResponse.ok) {
      throw new Error(`Resend failed: ${resendResponse.status}`);
    }

    const result = await resendResponse.json();
    return new Response(JSON.stringify({ success: true, id: result.id }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: String(error) }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
