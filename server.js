const express = require("express");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config(); // ✅ maglo-load ng .env variables

const app = express();
const PORT = process.env.PORT || 3000; // optional, pwede mong ilagay sa .env

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cors());

app.post("/send", (req, res) => {
  const { fullname, email, phone, subject, message } = req.body;

  // transporter gamit ang env variables
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,          // galing sa .env
      pass: process.env.EMAIL_PASSWORD  // galing sa .env
    }
  });

  let mailOptions = {
    from: email,
    to: process.env.EMAIL, // sa email mo
    subject: subject,
    text: `Full Name: ${fullname}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log(error);
      return res.status(500).send("Error sending email");
    }
    console.log("Email sent: " + info.response);
    res.status(200).send("Message sent successfully");
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});