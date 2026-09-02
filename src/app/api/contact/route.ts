import { NextResponse } from 'next/server';

type ContactPayload = {
  name: string;
  email: string;
  subject?: string;
  message: string;
  website?: string;  // Honeypot field
};

export async function POST(request: Request) {
  try {
    const body: ContactPayload = await request.json();
    const { name, email, subject, message, website } = body;
    
    // HONEYPOT CHECK: If website field is filled, it's a bot
    if (website && website.trim() !== "") {
      console.log("🚫 Spam blocked: honeypot triggered");
      // Return success anyway (don't let bots know they were blocked)
      return NextResponse.json({ 
        ok: true, 
        id: Date.now().toString() 
      });
    }
    
    // Validate required fields
    if (!name || name.trim().length < 2) {
      return NextResponse.json(
        { error: 'Name must be at least 2 characters' },
        { status: 400 }
      );
    }
    
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Valid email address is required' },
        { status: 400 }
      );
    }
    
    if (!message || message.trim().length < 10) {
      return NextResponse.json(
        { error: 'Message must be at least 10 characters' },
        { status: 400 }
      );
    }
    
    // Log the legitimate submission
    console.log('📧 New Contact Form Submission:');
    console.log(`   Name: ${name}`);
    console.log(`   Email: ${email}`);
    console.log(`   Subject: ${subject || 'No subject'}`);
    console.log(`   Message: ${message}`);
    console.log(`   Time: ${new Date().toLocaleString()}`);
    
    // TODO: Add email sending here (e.g., using Resend, Nodemailer, etc.)
    
    return NextResponse.json({ 
      ok: true, 
      id: Date.now().toString(),
      message: 'Message received successfully!' 
    });
    
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}