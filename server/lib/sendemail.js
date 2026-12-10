const dns = require("dns");
const https = require("https");
const nodemailer = require("nodemailer");

// Prefer IPv4 DNS resolution to avoid IPv6 SMTP timeouts on cloud hosts like Render
if (typeof dns.setDefaultResultOrder === "function") {
  dns.setDefaultResultOrder("ipv4first");
}

const smtpPort = parseInt(process.env.SMTP_PORT, 10) || 587;
const isSecure = process.env.SMTP_SECURE === "true" || smtpPort === 465;

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: smtpPort,
  secure: isSecure,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
  family: 4,
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
  tls: {
    rejectUnauthorized: false,
  },
});

const sendMailViaBrevo = (apiKey, mailOptions) => {
  return new Promise((resolve, reject) => {
    const senderEmail = process.env.BREVO_SENDER_EMAIL || process.env.SMTP_USER;
    if (!senderEmail) {
      return reject(new Error("Sender email (BREVO_SENDER_EMAIL or SMTP_USER) is missing"));
    }

    const recipients = Array.isArray(mailOptions.to)
      ? mailOptions.to.map((email) => ({ email }))
      : String(mailOptions.to)
          .split(",")
          .map((email) => ({ email: email.trim() }))
          .filter((r) => r.email);

    const payload = JSON.stringify({
      sender: {
        name: "SMS TEAM",
        email: senderEmail,
      },
      to: recipients,
      subject: mailOptions.subject,
      htmlContent: mailOptions.html || mailOptions.text || "",
    });

    const options = {
      hostname: "api.brevo.com",
      port: 443,
      path: "/v3/smtp/email",
      method: "POST",
      timeout: 15000,
      headers: {
        accept: "application/json",
        "api-key": apiKey,
        "content-type": "application/json",
        "content-length": Buffer.byteLength(payload),
      },
    };

    const req = https.request(options, (res) => {
      let responseBody = "";
      res.on("data", (chunk) => {
        responseBody += chunk;
      });

      res.on("end", () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          try {
            resolve(responseBody ? JSON.parse(responseBody) : { ok: true });
          } catch {
            resolve({ ok: true, raw: responseBody });
          }
        } else {
          reject(
            new Error(`Brevo API responded with status ${res.statusCode}: ${responseBody}`)
          );
        }
      });
    });

    req.on("timeout", () => {
      req.destroy(new Error("Brevo API request timed out"));
    });

    req.on("error", (error) => {
      reject(error);
    });

    req.write(payload);
    req.end();
  });
};

const sendMail = async (mailOptions) => {
  const brevoKey = process.env.BREVO_API_KEY && process.env.BREVO_API_KEY.trim();

  if (brevoKey) {
    try {
      console.log("Attempting to send email via Brevo HTTP API...");
      return await sendMailViaBrevo(brevoKey, mailOptions);
    } catch (brevoError) {
      console.warn(
        `Brevo API failed (${brevoError.message}). Falling back to Nodemailer SMTP...`
      );
    }
  }

  console.log("Sending email via Nodemailer SMTP...");
  return transporter.sendMail(mailOptions);
};

module.exports = {
  sendMail,
  verify: (...args) => transporter.verify(...args),
};
