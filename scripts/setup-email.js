// Email configuration setup script
// This script helps you configure SMTP settings for the enquiry form

console.log("=== Email Configuration Setup ===\n")

console.log(
  "To enable email functionality, you need to set up the following environment variables in your .env.local file:\n",
)

console.log("Required Environment Variables:")
console.log("SMTP_HOST=your-smtp-server.com (e.g., smtp.gmail.com)")
console.log("SMTP_PORT=587 (or 465 for SSL)")
console.log("SMTP_USER=your-email@domain.com")
console.log("SMTP_PASS=your-app-password")
console.log("SMTP_FROM=noreply@ecobiofuels.com")
console.log("ENQUIRY_EMAIL=enquiries@ecobiofuels.com\n")

console.log("Popular SMTP Providers:")
console.log("1. Gmail: smtp.gmail.com:587")
console.log("2. Outlook: smtp-mail.outlook.com:587")
console.log("3. Yahoo: smtp.mail.yahoo.com:587")
console.log("4. SendGrid: smtp.sendgrid.net:587")
console.log("5. Mailgun: smtp.mailgun.org:587\n")

console.log("For Gmail:")
console.log("- Enable 2-factor authentication")
console.log("- Generate an App Password")
console.log("- Use the App Password as SMTP_PASS\n")

console.log("Example .env.local file:")
console.log(`SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-business-email@gmail.com
SMTP_PASS=your-16-character-app-password
SMTP_FROM=noreply@alhanbiofuels.com
ENQUIRY_EMAIL=owner@alhanbiofuels.com`)

console.log("\n=== Setup Complete ===")
