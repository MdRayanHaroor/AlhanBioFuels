"use server"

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
    // Log the form data for now
    console.log("General enquiry form data:", Object.fromEntries(formData.entries()))

    // In a real implementation, you would send an email here
    // For now, we'll just return success
    return { success: true }
  } catch (error) {
    console.error("Error sending general enquiry:", error)
    return { success: false, error: "Failed to send enquiry" }
  }
}

export async function sendContactMessage(formData: FormData) {
  try {
    // Log the form data for now
    console.log("Contact form data:", Object.fromEntries(formData.entries()))

    // In a real implementation, you would send an email here
    // For now, we'll just return success
    return { success: true }
  } catch (error) {
    console.error("Error sending contact message:", error)
    return { success: false, error: "Failed to send message" }
  }
}

export async function sendInvestorRegistration(formData: FormData) {
  try {
    // Log the form data for now
    console.log("Investor registration form data:", Object.fromEntries(formData.entries()))

    // In a real implementation, you would send an email here
    // For now, we'll just return success
    return { success: true }
  } catch (error) {
    console.error("Error processing investor registration:", error)
    return { success: false, error: "Registration processing failed" }
  }
}
