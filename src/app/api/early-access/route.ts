import { NextRequest, NextResponse } from 'next/server';
import { google } from 'googleapis';
import nodemailer from 'nodemailer';
import { generateConfirmationEmailHTML, generateConfirmationEmailText } from '@/lib/email/templates';

// Types for the request body
interface EarlyAccessRequest {
  name: string;
  email: string;
  company: string;
  plan: 'personal' | 'pro' | 'enterprise';
  useCase: string;
}

// Google Sheets configuration
const GOOGLE_SHEETS_ID = process.env.GOOGLE_SHEETS_ID;
const GOOGLE_SERVICE_ACCOUNT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
const GOOGLE_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');

// Email configuration
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;
const EMAIL_HOST = process.env.EMAIL_HOST || 'smtp.zoho.com';
const EMAIL_PORT = parseInt(process.env.EMAIL_PORT || '587');

// Initialize Google Sheets Auth
async function getGoogleSheetsAuth() {
  if (!GOOGLE_SERVICE_ACCOUNT_EMAIL || !GOOGLE_PRIVATE_KEY) {
    throw new Error('Google Sheets credentials not configured');
  }

  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
      private_key: GOOGLE_PRIVATE_KEY,
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  return auth;
}

// Add data to Google Sheets
async function addToGoogleSheets(data: EarlyAccessRequest) {
  if (!GOOGLE_SHEETS_ID) {
    throw new Error('Google Sheets ID not configured');
  }

  const auth = await getGoogleSheetsAuth();
  const sheets = google.sheets({ version: 'v4', auth });

  const timestamp = new Date().toISOString();
  const values = [[
    timestamp,
    data.name,
    data.email,
    data.company || 'N/A',
    data.plan,
    data.useCase,
  ]];

  try {
    await sheets.spreadsheets.values.append({
      spreadsheetId: GOOGLE_SHEETS_ID,
      range: 'Sheet1!A:F', // Adjust range as needed
      valueInputOption: 'RAW',
      requestBody: {
        values,
      },
    });
  } catch (error) {
    console.error('Error adding to Google Sheets:', error);
    throw new Error('Failed to add data to Google Sheets');
  }
}

// Send confirmation email
async function sendConfirmationEmail(data: EarlyAccessRequest) {
  if (!EMAIL_USER || !EMAIL_PASS) {
    throw new Error('Email credentials not configured');
  }

  const transporter = nodemailer.createTransport({
    host: EMAIL_HOST,
    port: EMAIL_PORT,
    secure: EMAIL_PORT === 465, // Use true for 465, false for other ports
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
    requireTLS: true, // Enforce TLS
  });

  const mailOptions = {
    from: `"GitMesh Team" <${EMAIL_USER}>`,
    to: data.email,
    subject: 'GitMesh Early Access - Application Received',
    html: generateConfirmationEmailHTML(data),
    text: generateConfirmationEmailText(data),
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('Failed to send confirmation email');
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: EarlyAccessRequest = await request.json();

    // Validate required fields
    if (!body.name || !body.email || !body.plan || !body.useCase) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validate plan
    if (!['personal', 'pro', 'enterprise'].includes(body.plan)) {
      return NextResponse.json(
        { error: 'Invalid plan selection' },
        { status: 400 }
      );
    }

    // Add to Google Sheets
    try {
      await addToGoogleSheets(body);
    } catch (error) {
      console.error('Google Sheets error:', error);
      // Continue with email sending even if Sheets fails
    }

    // Send confirmation email
    try {
      await sendConfirmationEmail(body);
    } catch (error) {
      console.error('Email sending error:', error);
      // Return success even if email fails, but log the error
    }

    return NextResponse.json(
      { 
        success: true, 
        message: 'Early access request submitted successfully' 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
