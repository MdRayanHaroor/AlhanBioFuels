"use server"

export async function sendEnquiry(formData: FormData) {
  try {
    const data = {
      productId: formData.get("productId") as string,
      productName: formData.get("productName") as string,
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      company: formData.get("company") as string,
      quantity: formData.get("quantity") as string,
      urgency: formData.get("urgency") as string,
      location: formData.get("location") as string,
      budget: formData.get("budget") as string,
      message: formData.get("message") as string,
    }

    // Email content with logo
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="text-align: center; margin-bottom: 30px;">
          <img src="https://your-domain.com/images/logo/alhan-bio-fuels-logo.png" alt="Alhan Bio Fuels" style="max-width: 200px; height: auto;">
        </div>
        
        <h2 style="color: #16a34a; border-bottom: 2px solid #16a34a; padding-bottom: 10px;">
          New Product Enquiry - Alhan Bio Fuels
        </h2>
        
        <div style="background-color: #f0fdf4; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #15803d; margin: 0 0 10px 0;">Product Details</h3>
          <p><strong>Product:</strong> ${data.productName}</p>
          <p><strong>Product ID:</strong> ${data.productId}</p>
          <p><strong>Required Quantity:</strong> ${data.quantity}</p>
        </div>

        <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #334155; margin: 0 0 10px 0;">Customer Information</h3>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone}</p>
          ${data.company ? `<p><strong>Company:</strong> ${data.company}</p>` : ""}
          ${data.location ? `<p><strong>Delivery Location:</strong> ${data.location}</p>` : ""}
        </div>

        <div style="background-color: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #92400e; margin: 0 0 10px 0;">Business Details</h3>
          ${data.urgency ? `<p><strong>Urgency:</strong> ${data.urgency}</p>` : ""}
          ${data.budget ? `<p><strong>Budget Range:</strong> ${data.budget}</p>` : ""}
        </div>

        ${
          data.message
            ? `
          <div style="background-color: #f1f5f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #475569; margin: 0 0 10px 0;">Additional Message</h3>
            <p style="white-space: pre-wrap;">${data.message}</p>
          </div>
        `
            : ""
        }

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 12px;">
          <p>This enquiry was submitted through the Alhan Bio Fuels website on ${new Date().toLocaleString()}.</p>
          <p><strong>Reply to this email to respond directly to the customer.</strong></p>
        </div>
      </div>
    `

    // Send email using Resend API
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Alhan Bio Fuels <noreply@alhanbiofuels.com>",
        to: "alhanbiofuels.finance@gmail.com",
        subject: `New Enquiry: ${data.productName} - ${data.name}`,
        html: htmlContent,
        reply_to: data.email,
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error("Resend API error:", response.status, errorData)
      throw new Error(`Email API error: ${response.status}`)
    }

    const result = await response.json()
    console.log("Email sent successfully:", result)

    return { success: true }
  } catch (error) {
    console.error("Error sending enquiry:", error)
    return { success: false, error: "Failed to send enquiry" }
  }
}

export async function sendGeneralEnquiry(formData: FormData) {
  try {
    const data = {
      productId: formData.get("productId") as string,
      quantity: formData.get("quantity") as string,
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      whatsapp: formData.get("whatsapp") as string,
      company: formData.get("company") as string,
      industry: formData.get("industry") as string,
      location: formData.get("location") as string,
      urgency: formData.get("urgency") as string,
      budget: formData.get("budget") as string,
      frequency: formData.get("frequency") as string,
      message: formData.get("message") as string,
    }

    // Find product details
    const { products } = await import("./products-data")
    const product = products.find((p) => p.id === data.productId)
    const productName = product ? product.name : "General Enquiry"

    // Email content with logo
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="text-align: center; margin-bottom: 30px;">
          <img src="https://your-domain.com/images/logo/alhan-bio-fuels-logo.png" alt="Alhan Bio Fuels" style="max-width: 200px; height: auto;">
        </div>
        
        <h2 style="color: #16a34a; border-bottom: 2px solid #16a34a; padding-bottom: 10px;">
          New General Enquiry - Alhan Bio Fuels
        </h2>
        
        <div style="background-color: #f0fdf4; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #15803d; margin: 0 0 10px 0;">Product Information</h3>
          <p><strong>Product:</strong> ${productName}</p>
          <p><strong>Product ID:</strong> ${data.productId}</p>
          <p><strong>Required Quantity:</strong> ${data.quantity}</p>
          ${data.urgency ? `<p><strong>Urgency:</strong> ${data.urgency}</p>` : ""}
        </div>

        <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #334155; margin: 0 0 10px 0;">Customer Information</h3>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone}</p>
          ${data.whatsapp ? `<p><strong>WhatsApp:</strong> ${data.whatsapp}</p>` : ""}
          ${data.company ? `<p><strong>Company:</strong> ${data.company}</p>` : ""}
          ${data.industry ? `<p><strong>Industry:</strong> ${data.industry}</p>` : ""}
          <p><strong>Delivery Location:</strong> ${data.location}</p>
        </div>

        <div style="background-color: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #92400e; margin: 0 0 10px 0;">Business Details</h3>
          ${data.budget ? `<p><strong>Budget Range:</strong> ${data.budget}</p>` : ""}
          ${data.frequency ? `<p><strong>Purchase Frequency:</strong> ${data.frequency}</p>` : ""}
        </div>

        ${
          data.message
            ? `
          <div style="background-color: #f1f5f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #475569; margin: 0 0 10px 0;">Detailed Requirements</h3>
            <p style="white-space: pre-wrap;">${data.message}</p>
          </div>
        `
            : ""
        }

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 12px;">
          <p>This enquiry was submitted through the Alhan Bio Fuels website on ${new Date().toLocaleString()}.</p>
          <p><strong>Reply to this email to respond directly to the customer.</strong></p>
        </div>
      </div>
    `

    // Send email using Resend API
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Alhan Bio Fuels <noreply@alhanbiofuels.com>",
        to: "alhanbiofuels.finance@gmail.com",
        subject: `General Enquiry: ${productName} - ${data.name}`,
        html: htmlContent,
        reply_to: data.email,
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error("Resend API error:", response.status, errorData)
      throw new Error(`Email API error: ${response.status}`)
    }

    const result = await response.json()
    console.log("Email sent successfully:", result)

    return { success: true }
  } catch (error) {
    console.error("Error sending general enquiry:", error)
    return { success: false, error: "Failed to send enquiry" }
  }
}

export async function sendContactMessage(formData: FormData) {
  try {
    const data = {
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      company: formData.get("company") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
    }

    // Email content with logo
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="text-align: center; margin-bottom: 30px;">
          <img src="https://your-domain.com/images/logo/alhan-bio-fuels-logo.png" alt="Alhan Bio Fuels" style="max-width: 200px; height: auto;">
        </div>
        
        <h2 style="color: #16a34a; border-bottom: 2px solid #16a34a; padding-bottom: 10px;">
          New Contact Form Message - Alhan Bio Fuels
        </h2>
        
        <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #334155; margin: 0 0 10px 0;">Contact Information</h3>
          <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone}</p>
          ${data.company ? `<p><strong>Company:</strong> ${data.company}</p>` : ""}
        </div>

        <div style="background-color: #f0fdf4; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #15803d; margin: 0 0 10px 0;">Message Details</h3>
          <p><strong>Subject:</strong> ${data.subject}</p>
          <div style="background-color: #f1f5f9; padding: 15px; border-radius: 8px; margin: 10px 0;">
            <p style="white-space: pre-wrap;">${data.message}</p>
          </div>
        </div>

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 12px;">
          <p>This message was submitted through the Alhan Bio Fuels contact form on ${new Date().toLocaleString()}.</p>
          <p><strong>Reply to this email to respond directly to the customer.</strong></p>
        </div>
      </div>
    `

    // Send email using Resend API
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Alhan Bio Fuels <noreply@alhanbiofuels.com>",
        to: "alhanbiofuels.finance@gmail.com",
        subject: `Contact Form: ${data.subject} - ${data.firstName} ${data.lastName}`,
        html: htmlContent,
        reply_to: data.email,
      }),
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error("Resend API error:", response.status, errorData)
      throw new Error(`Email API error: ${response.status}`)
    }

    const result = await response.json()
    console.log("Contact email sent successfully:", result)

    return { success: true }
  } catch (error) {
    console.error("Error sending contact message:", error)
    return { success: false, error: "Failed to send message" }
  }
}

export async function sendInvestorRegistration(formData: FormData) {
  try {
    const data = {
      investorName: formData.get("investorName") as string,
      gender: formData.get("gender") as string,
      aadhaarNumber: formData.get("aadhaarNumber") as string,
      panNumber: formData.get("panNumber") as string,
      investmentInterest: formData.get("investmentInterest") as string,
      address: formData.get("address") as string,
      contactNumber: formData.get("contactNumber") as string,
      emailId: formData.get("emailId") as string,
      additionalInfo: formData.get("additionalInfo") as string,
    }

    console.log("Processing investor registration for:", data.investorName, "Email:", data.emailId)

    // Email content for internal notification with logo
    const internalHtmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="text-align: center; margin-bottom: 30px;">
          <img src="https://your-domain.com/images/logo/alhan-bio-fuels-logo.png" alt="Alhan Bio Fuels" style="max-width: 200px; height: auto;">
        </div>
        
        <h2 style="color: #16a34a; border-bottom: 2px solid #16a34a; padding-bottom: 10px;">
          New Investor Registration - Alhan Bio Fuels
        </h2>
        
        <div style="background-color: #f0fdf4; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #15803d; margin: 0 0 10px 0;">Investor Details</h3>
          <p><strong>Name:</strong> ${data.investorName}</p>
          <p><strong>Gender:</strong> ${data.gender}</p>
          <p><strong>Contact:</strong> ${data.contactNumber}</p>
          <p><strong>Email:</strong> ${data.emailId}</p>
        </div>

        <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #334155; margin: 0 0 10px 0;">Investment Information</h3>
          <p><strong>Investment Interest:</strong> ${data.investmentInterest}</p>
          <p><strong>Aadhaar Number:</strong> ${data.aadhaarNumber}</p>
          <p><strong>PAN Number:</strong> ${data.panNumber}</p>
        </div>

        <div style="background-color: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #92400e; margin: 0 0 10px 0;">Address</h3>
          <p>${data.address}</p>
        </div>

        ${
          data.additionalInfo
            ? `
          <div style="background-color: #f1f5f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #475569; margin: 0 0 10px 0;">Additional Information</h3>
            <p style="white-space: pre-wrap;">${data.additionalInfo}</p>
          </div>
        `
            : ""
        }

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 12px;">
          <p>This investor registration was submitted through the Alhan Bio Fuels website on ${new Date().toLocaleString()}.</p>
          <p><strong>Reply to this email to respond directly to the investor.</strong></p>
        </div>
      </div>
    `

    // Email content for investor confirmation with logo
    const investorHtmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <img src="https://your-domain.com/images/logo/alhan-bio-fuels-logo.png" alt="Alhan Bio Fuels" style="max-width: 200px; height: auto;">
          <h1 style="color: #16a34a; margin: 10px 0;">Alhan Bio Fuels</h1>
          <p style="color: #6b7280; font-size: 16px;">Powering Industries Preserving Nature</p>
        </div>

        <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; border-left: 4px solid #16a34a; margin-bottom: 20px;">
          <h2 style="color: #15803d; margin: 0 0 15px 0;">Dear ${data.investorName},</h2>
          <p style="color: #374151; line-height: 1.6; margin-bottom: 15px;">
            Thank you for showing interest in partnering with Alhan Biofuels.
          </p>
          <p style="color: #374151; line-height: 1.6; margin-bottom: 15px;">
            We have received your details successfully. Our team will review your submission and get back to you shortly with the next steps. If required, we may reach out for further information or to discuss potential opportunities.
          </p>
          <p style="color: #374151; line-height: 1.6;">
            We value your trust and look forward to building a fruitful association with you.
          </p>
        </div>

        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <h3 style="color: #374151; margin: 0 0 15px 0;">Your Registration Details:</h3>
          <p style="color: #6b7280; margin: 5px 0;"><strong>Investment Interest:</strong> ${data.investmentInterest}</p>
          <p style="color: #6b7280; margin: 5px 0;"><strong>Contact Number:</strong> ${data.contactNumber}</p>
          <p style="color: #6b7280; margin: 5px 0;"><strong>Email:</strong> ${data.emailId}</p>
        </div>

        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
          <p style="color: #15803d; font-weight: bold; margin-bottom: 10px;">Warm regards,</p>
          <p style="color: #15803d; font-weight: bold; margin-bottom: 15px;">Team Alhan Biofuels</p>
          
          <div style="color: #6b7280; font-size: 14px;">
            <p style="margin: 5px 0;">📞 +91 94459 93338</p>
            <p style="margin: 5px 0;">✉️ alhanbiofuels@gmail.com</p>
            <p style="margin: 5px 0;">🌐 www.alhanbiofuels.com</p>
          </div>
        </div>
      </div>
    `

    let internalEmailSent = false
    let investorEmailSent = false
    const errors = []

    // Send internal notification email
    try {
      console.log("Sending internal notification email...")
      const internalResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Alhan Bio Fuels <noreply@alhanbiofuels.com>",
          to: "alhanbiofuels.finance@gmail.com",
          subject: `New Investor Registration: ${data.investorName} - ${data.investmentInterest}`,
          html: internalHtmlContent,
          reply_to: data.emailId,
        }),
      })

      if (internalResponse.ok) {
        const internalResult = await internalResponse.json()
        console.log("Internal notification sent successfully:", internalResult)
        internalEmailSent = true
      } else {
        const errorText = await internalResponse.text()
        console.error("Failed to send internal notification:", internalResponse.status, errorText)
        errors.push(`Internal notification failed: ${internalResponse.status}`)
      }
    } catch (error) {
      console.error("Error sending internal notification:", error)
      errors.push(`Internal notification error: ${error instanceof Error ? error.message : "Unknown error"}`)
    }

    // Send confirmation email to investor
    try {
      console.log("Sending investor confirmation email to:", data.emailId)
      const investorResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Alhan Bio Fuels <noreply@alhanbiofuels.com>",
          to: data.emailId,
          subject: "Thank you for your interest in Alhan Bio Fuels - Registration Confirmed",
          html: investorHtmlContent,
        }),
      })

      if (investorResponse.ok) {
        const investorResult = await investorResponse.json()
        console.log("Investor confirmation sent successfully:", investorResult)
        investorEmailSent = true
      } else {
        const errorText = await investorResponse.text()
        console.error("Failed to send investor confirmation:", investorResponse.status, errorText)
        errors.push(`Investor confirmation failed: ${investorResponse.status} - ${errorText}`)
      }
    } catch (error) {
      console.error("Error sending investor confirmation:", error)
      errors.push(`Investor confirmation error: ${error instanceof Error ? error.message : "Unknown error"}`)
    }

    // Determine success based on what was sent
    if (internalEmailSent && investorEmailSent) {
      return {
        success: true,
        message: "Registration successful. Both internal notification and investor confirmation emails sent.",
      }
    } else if (internalEmailSent && !investorEmailSent) {
      return {
        success: true,
        message:
          "Registration received. Internal notification sent, but investor confirmation email failed. We'll contact you directly.",
        warning:
          "Investor confirmation email could not be sent. Please check your email address or contact us directly.",
      }
    } else if (!internalEmailSent && investorEmailSent) {
      return {
        success: true,
        message: "Registration successful. Investor confirmation sent.",
        warning: "Internal notification failed but registration was processed.",
      }
    } else {
      return {
        success: false,
        error: `Email delivery failed. Errors: ${errors.join(", ")}. Please contact us directly at +91 94459 93338`,
      }
    }
  } catch (error) {
    console.error("Error processing investor registration:", error)
    return {
      success: false,
      error: "Registration processing failed. Please try again or contact us directly.",
    }
  }
}
