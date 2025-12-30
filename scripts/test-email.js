// Test script to verify email configuration
import { sendMail } from '../src/lib/email.js';

async function testEmail() {
  try {
    console.log('Testing email configuration...');
    
    const result = await sendMail({
      to: 'pramaancare@gmail.com',
      subject: 'Test Email from Contact Form',
      text: 'This is a test email to verify the SMTP configuration is working.',
      html: '<p>This is a <strong>test email</strong> to verify the SMTP configuration is working.</p>',
    });
    
    console.log('Email sent successfully:', result.messageId);
    console.log('Response:', result);
  } catch (error) {
    console.error('Email sending failed:', error.message);
    console.error('Full error:', error);
  }
}

testEmail();
