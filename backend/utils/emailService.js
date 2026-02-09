const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Send email utility
const sendEmail = async (options) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: options.to,
      subject: options.subject,
      html: options.html
    };

    await transporter.sendMail(mailOptions);
    console.log(`Email sent to ${options.to}`);
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};

// Email templates
exports.sendWelcomeEmail = async (user) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #7C3AED;">Welcome to Veridia Hiring Platform!</h2>
      <p>Hi ${user.fullName},</p>
      <p>Thank you for registering with Veridia. Your account has been successfully created.</p>
      <p>You can now log in and submit your application for available positions.</p>
      <br>
      <p>Best regards,<br>Veridia HR Team</p>
    </div>
  `;

  await sendEmail({
    to: user.email,
    subject: 'Welcome to Veridia!',
    html
  });
};

exports.sendApplicationSubmittedEmail = async (application) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #7C3AED;">Application Submitted Successfully</h2>
      <p>Hi ${application.fullName},</p>
      <p>Thank you for submitting your application for the position of <strong>${application.position}</strong>.</p>
      <p>We have received your application and our HR team will review it shortly.</p>
      <p><strong>Application Status:</strong> Pending Review</p>
      <p>You can track your application status by logging into your dashboard.</p>
      <br>
      <p>Best regards,<br>Veridia HR Team</p>
    </div>
  `;

  await sendEmail({
    to: application.email,
    subject: 'Application Received - Veridia',
    html
  });
};

exports.sendStatusUpdateEmail = async (application, newStatus) => {
  const statusMessages = {
    reviewing: 'is currently under review',
    shortlisted: 'has been shortlisted for the next round',
    interview: 'has moved to the interview stage. Our team will contact you soon',
    rejected: 'has been rejected. We appreciate your interest and encourage you to apply for other positions',
    accepted: 'has been accepted! Congratulations! Our team will contact you with next steps'
  };

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #7C3AED;">Application Status Update</h2>
      <p>Hi ${application.fullName},</p>
      <p>Your application for the position of <strong>${application.position}</strong> ${statusMessages[newStatus]}.</p>
      <p><strong>Current Status:</strong> ${newStatus.charAt(0).toUpperCase() + newStatus.slice(1)}</p>
      <p>You can log in to your dashboard to view more details.</p>
      <br>
      <p>Best regards,<br>Veridia HR Team</p>
    </div>
  `;

  await sendEmail({
    to: application.email,
    subject: `Application Status Update - ${newStatus.charAt(0).toUpperCase() + newStatus.slice(1)}`,
    html
  });
};

exports.sendHRNotification = async (application) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #7C3AED;">New Application Submitted</h2>
      <p><strong>Applicant:</strong> ${application.fullName}</p>
      <p><strong>Position:</strong> ${application.position}</p>
      <p><strong>Email:</strong> ${application.email}</p>
      <p><strong>Phone:</strong> ${application.phone}</p>
      <p><strong>Submitted:</strong> ${new Date(application.submittedAt).toLocaleString()}</p>
      <br>
      <p>Please review this application in the HR dashboard.</p>
    </div>
  `;

  await sendEmail({
    to: process.env.EMAIL_USER, // Send to HR email
    subject: `New Application - ${application.fullName}`,
    html
  });
};