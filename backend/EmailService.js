// import nodemailer from "nodemailer";

// const transporter = nodemailer.createTransport({
//     host: "smtp.gmail.com",
//     port: 465,
//     secure: true,
//     auth: {
//         user: process.env.SMTP_USER,
//         pass: process.env.SMTP_PASS,
//     },
//     connectionTimeout: 30000,
//     greetingTimeout: 30000, 
//     socketTimeout: 30000,
// });

// export default transporter;

import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);
export default resend;