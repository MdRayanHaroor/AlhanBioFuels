// Resend Email Configuration Setup
// Resend is recommended for Next.js applications

console.log("=== Resend Email Configuration Setup ===\n")

console.log("Resend is the recommended email service for Next.js applications.\n")

console.log("Setup Steps:")
console.log("1. Visit https://resend.com and create an account")
console.log("2. Get your API key from the dashboard")
console.log("3. Install Resend: npm install resend")
console.log("4. Add environment variables to your .env.local file:\n")

console.log("Required Environment Variables:")
console.log("RESEND_API_KEY=your-resend-api-key")
console.log("SMTP_FROM=noreply@yourdomain.com")
console.log("ENQUIRY_EMAIL=alhanbiofuels@gmail.com\n")

console.log("Example .env.local file:")
console.log(`RESEND_API_KEY=re_123456789_abcdefghijklmnop
SMTP_FROM=noreply@alhanbiofuels.com
ENQUIRY_EMAIL=alhanbiofuels@gmail.com`)

console.log("\nAlternative Services:")
console.log("- SendGrid: https://sendgrid.com")
console.log("- Mailgun: https://mailgun.com")
console.log("- Amazon SES: https://aws.amazon.com/ses/")

console.log("\n=== Setup Complete ===")
console.log("The current implementation logs enquiries to console.")
console.log("Integrate with Resend or another service for production use.")
