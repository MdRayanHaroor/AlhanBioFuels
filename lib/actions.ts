"use server"
import { sendEmailWithResend } from "./email-service"

// Who receives form submissions. Set ENQUIRY_TO_EMAIL to your own address when testing,
// so test submissions don't reach the client. Leave it unset in production.
const ADMIN_EMAIL = process.env.ENQUIRY_TO_EMAIL || "alhanbiofuels@gmail.com"

// Never log what people type in: submissions hold contact details and, for investors, Aadhaar and PAN numbers.
function logSubmission(form: string, result: { success: boolean; error?: string }) {
  const outcome = result.success ? "email sent" : `email failed: ${result.error}`
  console.log(`[${new Date().toISOString()}] ${form} form submitted, ${outcome}`)
}

// Send enquiry from a product page (same emails as the general enquiry form)
export async function sendEnquiry(formData: FormData) {
  return sendGeneralEnquiry(formData)
}

// Send general enquiry email
export async function sendGeneralEnquiry(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries())

    const product = data.productName || data.productId || "N/A"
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

    const htmlToAdmin = `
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

    const htmlToUser = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #ccc;padding:20px;border-radius:8px;">
        <h2 style="color:#1d4ed8;">✅ We've Received Your Product Enquiry</h2>
        <p>Dear ${name},</p>
        <p>Thank you for reaching out to Alhan Bio Fuels. We have received your product enquiry and our team will get back to you soon.</p>
        <br/>
        <p>Warm regards,<br/>Team Alhan Bio Fuels</p>
      </div>
    `

    // 1. Send email to admin
    const result = await sendEmailWithResend({
      from: "Alhan Bio Fuels <noreply@alhanbiofuels.com>",
      to: ADMIN_EMAIL,
      subject: "New Product Enquiry Received",
      html: htmlToAdmin,
      replyTo: data.email?.toString(),
    })

    // 2. Send confirmation to the user
    await sendEmailWithResend({
      from: "Alhan Bio Fuels <noreply@alhanbiofuels.com>",
      to: email.toString(),
      subject: "Thanks for Your Product Enquiry",
      html: htmlToUser,
      replyTo: "noreply@alhanbiofuels.com",
    })

    logSubmission("Product enquiry", result)
    return result
  } catch (error) {
    console.error("Error sending general enquiry:", error)
    return { success: false, error: "Failed to send enquiry" }
  }
}

// Send contact message form
export async function sendContactMessage(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries())

    const { firstName, lastName, email, contactNumber, company, subject, message } = data

    const htmlToAdmin = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #ccc; padding: 20px; border-radius: 8px;">
        <h2 style="color: #0e7c7b;">New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${contactNumber || "N/A"}</p>
        <p><strong>Company:</strong> ${company || "N/A"}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <div style="background: #f9f9f9; padding: 10px; border-radius: 5px;">${message}</div>
      </div>
    `

    const htmlToUser = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #ccc; padding: 20px; border-radius: 8px;">
        <h2 style="color: #047857;">📬 We've Received Your Message</h2>
        <p>Dear ${firstName},</p>
        <p>Thank you for contacting Alhan Bio Fuels. Our team has received your message and will respond shortly.</p>
        <br />
        <p>Warm regards,<br/>Team Alhan Bio Fuels</p>
      </div>
    `

    // 1. Send email to admin
    const result = await sendEmailWithResend({
      from: "Alhan Bio Fuels <noreply@alhanbiofuels.com>",
      to: ADMIN_EMAIL,
      subject: `Website Contact from ${firstName} ${lastName}`,
      html: htmlToAdmin,
      replyTo: data.email?.toString(),
    })

    // 2. Confirmation email to user
    await sendEmailWithResend({
      from: "Alhan Bio Fuels <noreply@alhanbiofuels.com>",
      to: email.toString(),
      subject: "Thanks for Contacting Alhan Bio Fuels",
      html: htmlToUser,
      replyTo: "noreply@alhanbiofuels.com",
    })

    logSubmission("Contact", result)
    return result
  } catch (error) {
    console.error("Error sending contact message:", error)
    return { success: false, error: "Failed to send message" }
  }
}

// Send investor registration email
export async function sendInvestorRegistration(formData: FormData) {
  try {
    const data = Object.fromEntries(formData.entries())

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
      from: "Alhan Bio Fuels <noreply@alhanbiofuels.com>",
      to: ADMIN_EMAIL,
      subject: "New Investor Registration",
      html: html,
      replyTo: data.emailId?.toString(),
    })

    try {
      await sendEmailWithResend({
                from: "Alhan Bio Fuels <noreply@alhanbiofuels.com>",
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

    logSubmission("Investor registration", result)
    return result
  } catch (error) {
    console.error("Error processing investor registration:", error)
    return { success: false, error: "Registration processing failed" }
  }
}

