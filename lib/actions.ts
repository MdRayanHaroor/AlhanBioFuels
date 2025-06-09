import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendContactEmail(formData: FormData) {
  try {
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact Form Submission</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <img src="https://your-domain.com/images/logo/alhan-bio-fuels-logo.png" alt="Alhan Bio Fuels" style="max-width: 200px; height: auto;">
  </div>
  
  <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
    <h2 style="color: #2c5530; margin-top: 0;">New Contact Form Submission</h2>
    <p><strong>Name:</strong> ${formData.get("name")}</p>
    <p><strong>Email:</strong> ${formData.get("email")}</p>
    <p><strong>Phone:</strong> ${formData.get("phone")}</p>
    <p><strong>Subject:</strong> ${formData.get("subject")}</p>
    <p><strong>Message:</strong></p>
    <div style="background-color: white; padding: 15px; border-radius: 4px; border-left: 4px solid #22c55e;">
      ${formData.get("message")}
    </div>
  </div>
  
  <div style="text-align: center; font-size: 12px; color: #666; border-top: 1px solid #eee; padding-top: 20px;">
    <p>This email was sent from the Alhan Bio Fuels contact form.</p>
    <p>© 2024 Alhan Bio Fuels. All rights reserved.</p>
  </div>
</body>
</html>
`

    const data = await resend.emails.send({
      from: "Contact Form <onboarding@resend.dev>",
      to: ["delivered@resend.dev"],
      subject: "Contact Form Submission",
      html: htmlContent,
    })

    return { success: true, data }
  } catch (error) {
    return { success: false, error }
  }
}

export async function sendEnquiryEmail(formData: FormData) {
  try {
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Product Enquiry</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <img src="https://your-domain.com/images/logo/alhan-bio-fuels-logo.png" alt="Alhan Bio Fuels" style="max-width: 200px; height: auto;">
  </div>
  
  <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
    <h2 style="color: #2c5530; margin-top: 0;">New Product Enquiry</h2>
    <p><strong>Name:</strong> ${formData.get("name")}</p>
    <p><strong>Email:</strong> ${formData.get("email")}</p>
    <p><strong>Phone:</strong> ${formData.get("phone")}</p>
    <p><strong>Company:</strong> ${formData.get("company")}</p>
    <p><strong>Product Interest:</strong> ${formData.get("product")}</p>
    <p><strong>Quantity Required:</strong> ${formData.get("quantity")}</p>
    <p><strong>Message:</strong></p>
    <div style="background-color: white; padding: 15px; border-radius: 4px; border-left: 4px solid #22c55e;">
      ${formData.get("message")}
    </div>
  </div>
  
  <div style="text-align: center; font-size: 12px; color: #666; border-top: 1px solid #eee; padding-top: 20px;">
    <p>This email was sent from the Alhan Bio Fuels enquiry form.</p>
    <p>© 2024 Alhan Bio Fuels. All rights reserved.</p>
  </div>
</body>
</html>
`

    const data = await resend.emails.send({
      from: "Enquiry Form <onboarding@resend.dev>",
      to: ["delivered@resend.dev"],
      subject: "Product Enquiry",
      html: htmlContent,
    })

    return { success: true, data }
  } catch (error) {
    return { success: false, error }
  }
}

export async function sendInvestorEmail(formData: FormData) {
  try {
    // For the internal notification email
    const internalHtmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Investor Registration</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <img src="https://your-domain.com/images/logo/alhan-bio-fuels-logo.png" alt="Alhan Bio Fuels" style="max-width: 200px; height: auto;">
  </div>
  
  <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
    <h2 style="color: #2c5530; margin-top: 0;">New Investor Registration</h2>
    <p><strong>Name:</strong> ${formData.get("name")}</p>
    <p><strong>Email:</strong> ${formData.get("email")}</p>
    <p><strong>Phone:</strong> ${formData.get("phone")}</p>
    <p><strong>Investment Interest:</strong> ${formData.get("investment")}</p>
    <p><strong>Investment Amount:</strong> ${formData.get("amount")}</p>
    <p><strong>Message:</strong></p>
    <div style="background-color: white; padding: 15px; border-radius: 4px; border-left: 4px solid #22c55e;">
      ${formData.get("message")}
    </div>
  </div>
  
  <div style="text-align: center; font-size: 12px; color: #666; border-top: 1px solid #eee; padding-top: 20px;">
    <p>This email was sent from the Alhan Bio Fuels investor registration form.</p>
    <p>© 2024 Alhan Bio Fuels. All rights reserved.</p>
  </div>
</body>
</html>
`

    // For the investor confirmation email
    const investorHtmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Investment Interest Confirmation</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 30px;">
    <img src="https://your-domain.com/images/logo/alhan-bio-fuels-logo.png" alt="Alhan Bio Fuels" style="max-width: 200px; height: auto;">
  </div>
  
  <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
    <h2 style="color: #2c5530; margin-top: 0;">Thank You for Your Investment Interest</h2>
    <p>Dear ${formData.get("name")},</p>
    <p>Thank you for your interest in investing with Alhan Bio Fuels. We have received your registration and our investment team will review your information.</p>
    
    <div style="background-color: white; padding: 15px; border-radius: 4px; border: 1px solid #e5e7eb; margin: 20px 0;">
      <h3 style="color: #2c5530; margin-top: 0;">Your Registration Details:</h3>
      <p><strong>Investment Interest:</strong> ${formData.get("investment")}</p>
      <p><strong>Investment Amount:</strong> ${formData.get("amount")}</p>
    </div>
    
    <p>Our team will contact you within 2-3 business days to discuss investment opportunities and next steps.</p>
    <p>If you have any immediate questions, please don't hesitate to contact us.</p>
  </div>
  
  <div style="text-align: center; font-size: 12px; color: #666; border-top: 1px solid #eee; padding-top: 20px;">
    <p>Best regards,<br>The Alhan Bio Fuels Investment Team</p>
    <p>© 2024 Alhan Bio Fuels. All rights reserved.</p>
  </div>
</body>
</html>
`

    // Send internal notification
    await resend.emails.send({
      from: "Investor Registration <onboarding@resend.dev>",
      to: ["delivered@resend.dev"], // Replace with the internal email address
      subject: "New Investor Registration",
      html: internalHtmlContent,
    })

    // Send confirmation email to the investor
    const investorEmail = formData.get("email") as string
    await resend.emails.send({
      from: "Alhan Bio Fuels <onboarding@resend.dev>",
      to: [investorEmail],
      subject: "Investment Interest Confirmation",
      html: investorHtmlContent,
    })

    return { success: true }
  } catch (error) {
    return { success: false, error }
  }
}
