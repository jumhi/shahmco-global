export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, company, service, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  if (!RESEND_API_KEY) {
    return res.status(500).json({ error: "Missing RESEND_API_KEY" });
  }

  try {
    const htmlTemplate = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: 'DM Sans', 'Segoe UI', sans-serif; background: #f5f5f5; color: #333; }
        .container { max-width: 640px; margin: 0 auto; background: #fff; padding: 40px; border-radius: 8px; }
        .header { border-bottom: 2px solid #C9A432; padding-bottom: 20px; margin-bottom: 30px; }
        .header h1 { color: #C9A432; margin: 0; font-size: 24px; }
        .field { margin-bottom: 18px; }
        .field-label { font-weight: 600; color: #C9A432; font-size: 11px; text-transform: uppercase; margin-bottom: 5px; }
        .message-box { background: #f9f9f9; border-left: 3px solid #C9A432; padding: 15px; border-radius: 4px; }
        .footer { border-top: 1px solid #eee; padding-top: 20px; font-size: 12px; color: #999; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>SHAHMCO GLOBAL</h1>
          <p>New Client Enquiry</p>
        </div>
        <div class="field">
          <div class="field-label">From</div>
          <div><strong>${name}</strong> &lt;${email}&gt;</div>
        </div>
        <div class="field">
          <div class="field-label">Company</div>
          <div>${company || "Not provided"}</div>
        </div>
        <div class="field">
          <div class="field-label">Service</div>
          <div>${service || "General"}</div>
        </div>
        <div class="field">
          <div class="field-label">Message</div>
          <div class="message-box">${message.replace(/\n/g, "<br>")}</div>
        </div>
        <div class="footer">
          <p>Reply to: <strong>${email}</strong></p>
        </div>
      </div>
    </body>
    </html>
    `;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "noreply@shahmco.com",
        to: "info@shahmco.com",
        subject: `New Enquiry: ${name} — ${service || "General"}`,
        html: htmlTemplate,
        reply_to: email,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("Resend error:", error);
      return res.status(response.status).json({ error: "Failed to send email" });
    }

    const data = await response.json();
    return res.status(200).json({ success: true, id: data.id });
  } catch (error) {
    console.error("API error:", error);
    return res.status(500).json({ error: error.message });
  }
}
