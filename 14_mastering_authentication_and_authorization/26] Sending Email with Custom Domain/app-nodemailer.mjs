import nodemailer from "nodemailer";

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  //   port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: "",
    pass: "",
  },
});

try {
  const info = await transporter.sendMail({
    from: '"Sharvil Amburle" <amburlesarvil@gmail.com>',
    to: "amburlesarvil@gmail.com",
    subject: "Hello", 
    // text: "Hello world?", 
    html: "<h2>Hello world?</h2>",
  });

  console.log("Message sent: %s", info.messageId);
  // Preview URL is only available when using an Ethereal test account
  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
} catch (err) {
  console.error("Error while sending mail:", err);
}
