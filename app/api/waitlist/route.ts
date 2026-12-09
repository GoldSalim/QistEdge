import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    // 1. Send notification to YOU (QistEdge Admin)
    await resend.emails.send({
      from: 'QistEdge Alerts <onboarding@resend.dev>', 
      to: 'ggold2862@gmail.com',
      subject: '🚀 New Halal Investment Waitlist Signup',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
          <h2 style="color: #059669; margin-top: 0;">New Waitlist Signup</h2>
          <p>Someone just joined your Halal Investment waitlist!</p>
          <p style="font-size: 16px; background: #ecfdf5; padding: 15px; border-radius: 6px; border-left: 4px solid #059669;">
            <strong>Email:</strong> ${email}
          </p>
          <p style="color: #6b7280; font-size: 14px; margin-bottom: 0;">
            Received on ${new Date().toLocaleString()}
          </p>
        </div>
      `,
    });

    // 2. Send friendly confirmation to the USER
    await resend.emails.send({
      from: 'Onikola from QistEdge <onboarding@resend.dev>',
      to: email,
      subject: 'Welcome to the QistEdge Halal Investment Waitlist! 🌟',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; color: #374151; line-height: 1.6;">
          <h2 style="color: #059669;">Hi there,</h2>
          
          <p>Thank you for joining the waitlist for the <strong>QistEdge Halal Investment Fund</strong>! We are thrilled to have you.</p>
          
          <p>As you know, our first fund is fully subscribed, but we are actively working on the next allocation. You are now at the front of the line to be notified the moment new spots open up.</p>
          
          <p>We built this because we believe in ethical, impact-driven investing that goes beyond just ticking boxes. We're excited to have you on this journey with us.</p>
          
          <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 25px 0;">
            <p style="margin: 0; font-weight: bold; color: #111827;">What happens next?</p>
            <p style="margin: 5px 0 0 0; font-size: 14px;">When a new fund opens, you'll be the first to receive the details and an invitation to invest.</p>
          </div>

          <p>If you have any questions in the meantime, simply reply to this email. We'd love to hear from you.</p>
          
          <p>Warm regards,</p>
          <p style="margin-bottom: 0;"><strong>Onikola Hameed</strong><br/>
          Founder & Managing Partner<br/>
          <span style="color: #059669;">QistEdge Professionals</span></p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Waitlist error:', error);
    return NextResponse.json(
      { error: 'Failed to send email. Please try again.' },
      { status: 500 }
    );
  }
}