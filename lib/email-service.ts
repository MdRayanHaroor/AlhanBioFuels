// Email service using Resend API (recommended for Next.js)
// To use this, you'll need to:
// 1. Install Resend: npm install resend
// 2. Get API key from resend.com
// 3. Add RESEND_API_KEY to your environment variables

export async function sendEmailWithResend(emailData: {
  from: string; // Add from to the expected parameters
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}) {
  try {
    // Validate API key
    if (!process.env.RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not set in environment variables");
    }

    // Validate from address
    // if (!emailData.from.includes("@alhanbiofuels.com")) {
    //   throw new Error("Invalid from address: must use verified alhanbiofuels.com domain");
    // }

    // Log the API request payload for debugging
    const requestPayload = {
      from: emailData.from,
      to: emailData.to,
      subject: emailData.subject,
      html: emailData.html,
      reply_to: emailData.replyTo,
    };
    console.log("Resend API request payload:", JSON.stringify(requestPayload, null, 2));

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestPayload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Resend response error:", errorText);
      throw new Error(`Email API error: ${response.status} - ${errorText}`);
    }

    const result = await response.json();
    console.log("Resend API success response:", JSON.stringify(result, null, 2));
    return { success: true, data: result };
  } catch (error) {
    console.error("Email sending error:", error);
    return { success: false, error: error instanceof Error ? error.message : "Unknown error" };
  }
}

// Alternative: Using Web API for simple email (works in most environments)
export async function sendSimpleEmail(emailData: {
  name: string
  email: string
  subject: string
  message: string
}) {
  try {
    // This creates a mailto link that opens the user's email client
    // Not ideal for automated sending, but works as a fallback
    const mailtoLink = `mailto:${process.env.ENQUIRY_EMAIL || "alhanbiofuels@gmail.com"}?subject=${encodeURIComponent(emailData.subject)}&body=${encodeURIComponent(`
From: ${emailData.name} (${emailData.email})

${emailData.message}
    `)}`

    console.log("Email would be sent via:", mailtoLink)
    return { success: true, mailtoLink }
  } catch (error) {
    console.error("Error creating email:", error)
    return { success: false, error: "Failed to create email" }
  }
}
