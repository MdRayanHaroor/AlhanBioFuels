"use server"
import { sendEmailWithResend } from "./email-service"

export async function sendEnquiry(formData: FormData) {
  try {
    // Log the form data for now
    console.log("Enquiry form data:", Object.fromEntries(formData.entries()))

    // In a real implementation, you would send an email here
    // For now, we'll just return success
    return { success: true }
  } catch (error) {
    console.error("Error sending enquiry:", error)
    return { success: false, error: "Failed to send enquiry" }
  }
}

export async function sendGeneralEnquiry(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries())
    console.log("General enquiry form data:", data)

    const product = data.productId || "N/A"
    const quantity = data.quantity || "N/A"
    const name = data.name || "N/A"
    const email = data.email || "N/A"
    const phone = data.phone || "N/A"
    const whatsapp = data.whatsapp || "N/A"
    const company = data.company || "N/A"
    const industry = data.industry || "N/A"
    const location = data.location || "N/A"
    const urgency = data.urgency || "N/A"
    const budget = data.budget || "N/A"
    const frequency = data.frequency || "N/A"
    const message = data.message || "N/A"

    const html = `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #ccc;padding:20px;border-radius:8px;">
    <h2 style="color:#1d4ed8;">📦 New Product Enquiry</h2>
    <p><strong>Product:</strong> ${product}</p>
    <p><strong>Required Quantity:</strong> ${quantity}</p>
    <hr />
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>WhatsApp:</strong> ${whatsapp}</p>
    <hr />
    <p><strong>Company:</strong> ${company}</p>
    <p><strong>Industry:</strong> ${industry}</p>
    <p><strong>Delivery Location:</strong> ${location}</p>
    <p><strong>Urgency:</strong> ${urgency}</p>
    <hr />
    <p><strong>Budget:</strong> ${budget}</p>
    <p><strong>Frequency:</strong> ${frequency}</p>
    <p><strong>Additional Message:</strong></p>
    <div style="background:#f9f9f9;padding:10px;border-radius:5px;">${message}</div>
  </div>
`


    const result = await sendEmailWithResend({
      to: process.env.ENQUIRY_EMAIL || "mohammedrayan977@gmail.com",
      subject: "New Product Enquiry Received",
      html: html,
      replyTo: email.toString(),
    })

    return result
  } catch (error) {
    console.error("Error sending general enquiry:", error)
    return { success: false, error: "Failed to send enquiry" }
  }
}

export async function sendContactMessage(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries())
    console.log("Contact form data:", data)

    const html = `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #ccc;padding:20px;border-radius:8px;">
    <h2 style="color:#0e7c7b;">📩 New Contact Form Submission</h2>
    <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Phone:</strong> ${data.phone}</p>
    <p><strong>Company:</strong> ${data.company || "N/A"}</p>
    <p><strong>Subject:</strong> ${data.subject}</p>
    <p><strong>Message:</strong></p>
    <div style="background:#f9f9f9;padding:10px;border-radius:5px;">${data.message}</div>
  </div>
`


    const result = await sendEmailWithResend({
      to: process.env.ENQUIRY_EMAIL ||  "mohammedrayan977@gmail.com", // ✅ for testing
      subject: "New Contact Form Submission",
      html: html,
      replyTo: data.email?.toString(),
    })

    return result
  } catch (error) {
    console.error("Error sending contact message:", error)
    return { success: false, error: "Failed to send message" }
  }
}

export async function sendInvestorRegistration(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries())
    console.log("Investor registration form data:", data)

    const html = `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #ccc;padding:20px;border-radius:8px;">
    <h2 style="color:#047857;">💼 New Investor Registration</h2>
    <p><strong>Name:</strong> ${data.investorName}</p>
    <p><strong>Gender:</strong> ${data.gender}</p>
    <p><strong>Aadhaar:</strong> ${data.aadhaarNumber}</p>
    <p><strong>PAN:</strong> ${data.panNumber}</p>
    <p><strong>Investment Interest:</strong> ${data.investmentInterest}</p>
    <p><strong>Address:</strong> ${data.address}</p>
    <p><strong>Contact:</strong> ${data.contactNumber}</p>
    <p><strong>Email:</strong> ${data.emailId}</p>
    <p><strong>Additional Info:</strong></p>
    <div style="background:#f9f9f9;padding:10px;border-radius:5px;">${data.additionalInfo}</div>
  </div>
`


    const result = await sendEmailWithResend({
      to: process.env.ENQUIRY_EMAIL || "mohammedrayan977@gmail.com",
      subject: "New Investor Registration",
      html: html,
      replyTo: data.emailId?.toString(),
    })

    try {
      await sendEmailWithResend({
        to: data.emailId?.toString(),
        subject: "Thank You for Registering as an Investor",
        html: `
          <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #ccc;padding:20px;border-radius:8px;">
            <h2 style="color:#047857;">✅ Registration Received</h2>
            <p>Dear ${data.investorName},</p>
            <p>Thank you for your interest in investing with Alhan Bio Fuels. We have received your registration and will contact you shortly.</p>
            <br/>
            <p>Regards,<br/>Team Alhan Bio Fuels</p>
          </div>
        `,
        replyTo: "noreply@alhanbiofuels.com",
      })
    } catch (confirmationError) {
      console.warn("Confirmation email failed:", confirmationError)
    }


    return result
  } catch (error) {
    console.error("Error processing investor registration:", error)
    return { success: false, error: "Registration processing failed" }
  }
}
