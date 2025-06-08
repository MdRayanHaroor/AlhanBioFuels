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

    // Email content
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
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
        from: "Alhan Bio Fuels <onboarding@resend.dev>",
        to: "mohammedrayan977@gmail.com",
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

    // Email content
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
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
        from: "Alhan Bio Fuels <onboarding@resend.dev>",
        to: "mohammedrayan977@gmail.com",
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

    // Email content
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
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
        from: "Alhan Bio Fuels <onboarding@resend.dev>",
        to: "mohammedrayan977@gmail.com",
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
