interface EmailTemplateData {
  name: string;
  email: string;
  company: string;
  plan: string;
  useCase: string;
}

export function generateConfirmationEmailHTML(data: EmailTemplateData): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://gitmesh.dev';
  const githubUrl = 'https://github.com/LF-Decentralized-Trust-Mentorships/gitmesh';
  const isPro = data.plan.toLowerCase() === 'pro';
  
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>GitMesh Early Access - Application Received</title>
      <style>
        body { 
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
          line-height: 1.6; 
          color: #1e293b; 
          margin: 0; 
          padding: 0; 
          background-color: #f8fafc;
        }
        .container { 
          max-width: 600px; 
          margin: 0 auto; 
          padding: 20px;
        }
        .header { 
          background: linear-gradient(135deg, #1e40af 0%, #1d4ed8 100%);
          padding: 40px 30px; 
          text-align: center; 
          border-radius: 12px 12px 0 0;
          color: white;
        }
        .logo { 
          font-size: 28px; 
          font-weight: bold; 
          margin-bottom: 10px;
          letter-spacing: -0.5px;
        }
        .header h1 {
          margin: 0;
          font-size: 24px;
          font-weight: 600;
        }
        .content { 
          background: white; 
          padding: 40px 30px; 
          border-radius: 0 0 12px 12px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        .status-box { 
          background: #f1f5f9; 
          padding: 25px; 
          border-radius: 8px; 
          margin: 25px 0;
          border-left: 4px solid #3b82f6;
        }
        .status-box h3 {
          margin-top: 0;
          color: #1e293b;
          font-size: 18px;
        }
        .details-box {
          background: #fafafa;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 20px;
          margin: 20px 0;
        }
        .details-box h4 {
          margin-top: 0;
          color: #374151;
          font-size: 16px;
        }
        .detail-item {
          display: flex;
          justify-content: space-between;
          padding: 8px 0;
          border-bottom: 1px solid #f3f4f6;
        }
        .detail-item:last-child {
          border-bottom: none;
        }
        .detail-label {
          font-weight: 600;
          color: #6b7280;
        }
        .detail-value {
          color: #1f2937;
        }
        .opensource-section {
          background: #ecfdf5;
          border: 1px solid #10b981;
          border-radius: 8px;
          padding: 20px;
          margin: 25px 0;
        }
        .opensource-section h3 {
          margin-top: 0;
          color: #047857;
          font-size: 18px;
        }
        .button { 
          display: inline-block; 
          background: #059669; 
          color: white !important; 
          padding: 14px 28px; 
          text-decoration: none; 
          border-radius: 8px; 
          margin: 15px 0;
          font-weight: 600;
          transition: background-color 0.2s;
        }
        .button:hover {
          background: #047857;
        }
        .footer { 
          text-align: center; 
          color: #6b7280; 
          font-size: 14px; 
          margin-top: 30px;
          padding: 20px;
        }
        .footer a {
          color: #3b82f6;
          text-decoration: none;
        }
        a {
          color: #3b82f6;
          text-decoration: none;
        }
        a:hover {
          text-decoration: underline;
        }
        @media only screen and (max-width: 600px) {
          .container {
            padding: 10px;
          }
          .content, .header {
            padding: 20px;
          }
          .detail-item {
            flex-direction: column;
            gap: 4px;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">GitMesh</div>
          <h1>Application Received</h1>
        </div>
        
        <div class="content">
          <p style="font-size: 16px; margin-bottom: 20px;">Dear ${data.name},</p>
          
          <p>Thank you for your interest in GitMesh. We have successfully received your early access application and appreciate your enthusiasm for our code collaboration platform.</p>
          
          <div class="details-box">
            <h4>Application Summary</h4>
            <div class="detail-item">
              <span class="detail-label">Plan:</span>
              <span class="detail-value">${data.plan.charAt(0).toUpperCase() + data.plan.slice(1)} Plan</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Company:</span>
              <span class="detail-value">${data.company || 'Individual Developer'}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Email:</span>
              <span class="detail-value">${data.email}</span>
            </div>
          </div>
          
          <div class="status-box">
            <h3>Review Timeline</h3>
            <p><strong>We will review your application and respond within ${isPro ? '7 business days' : '15 business days'}.</strong></p>
            <p>As an open-source project, we receive numerous applications and cannot provide early access to everyone. However, we don't believe in making people wait long, so you will receive our decision soon.</p>
            ${!isPro ? 
              '<p>Pro plan applications have an increased chance of approval during this early stage, as revenue helps fund our infrastructure and development efforts to provide the best service possible.</p><p>We approve many free plan applications as well, so don\'t lose hope. We believe in making GitMesh accessible to developers at all levels.</p>' :
              ''
            }
          </div>
          
          ${!isPro ? `
          <div class="opensource-section">
            <h3>Try GitMesh Now</h3>
            <p>While you wait for your application review, you can run GitMesh locally since we are an open-source project. This gives you immediate access to explore all features and capabilities.</p>
            <div style="text-align: center; margin: 20px 0;">
              <a href="${githubUrl}" class="button">
                Access GitHub Repository
              </a>
            </div>
          </div>
          ` : ''}
          
          <div style="border-top: 1px solid #e5e7eb; padding-top: 20px; margin-top: 30px;">
            <p style="margin-bottom: 5px;"><strong>Questions?</strong></p>
            <p style="margin-top: 5px;">Contact us at <a href="mailto:support@gitmesh.dev">support@gitmesh.dev</a></p>
          </div>
          
          <p style="margin-top: 30px;">
            Best regards,<br>
            <strong>The GitMesh Team</strong>
          </p>
        </div>
        
        <div class="footer">
          <p>This email was sent because you applied for early access to GitMesh.</p>
          <p style="font-size: 12px; color: #9ca3af;">&copy; 2025 GitMesh. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export function generateConfirmationEmailText(data: EmailTemplateData): string {
  const githubUrl = 'https://github.com/LF-Decentralized-Trust-Mentorships/gitmesh';
  const isPro = data.plan.toLowerCase() === 'pro';
  
  return `
GitMesh Early Access - Application Received

Dear ${data.name},

Thank you for your interest in GitMesh. We have successfully received your early access application and appreciate your enthusiasm for our code collaboration platform.

APPLICATION SUMMARY:
- Plan: ${data.plan.charAt(0).toUpperCase() + data.plan.slice(1)} Plan
- Company: ${data.company || 'Individual Developer'}
- Email: ${data.email}

REVIEW TIMELINE:
We will review your application and respond within ${isPro ? '7 business days' : '15 business days'}.

As an open-source project, we receive numerous applications and cannot provide early access to everyone. However, we don't believe in making people wait long, so you will receive our decision soon.

${!isPro ? 
  'Pro plans have higher approval chances as they help fund our infrastructure, though we still consider many free applications.' :
  ''
}

${!isPro ? `
TRY GITMESH NOW:
While you wait for your application review, you can run GitMesh locally since we are an open-source project. This gives you immediate access to explore all features and capabilities.

GitHub Repository: ${githubUrl}
` : ''}

Questions?
Contact us at support@gitmesh.dev

Best regards,
The GitMesh Team

---
This email was sent because you applied for early access to GitMesh.
© 2025 GitMesh. All rights reserved.
  `.trim();
}