// Cloudflare Pages Function: POST /api/inquiry
// Handles workflow enquiry submissions for Sanchara Works.

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_EMAIL_TO?: string;
  CONTACT_EMAIL_FROM?: string;
  CF_TURNSTILE_SECRET_KEY?: string;
}

const JSON_HEADERS = { 'Content-Type': 'application/json' };

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  try {
    const ip = request.headers.get('cf-connecting-ip') || '127.0.0.1';
    const body = (await request.json()) as Record<string, unknown>;

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const businessName = typeof body.businessName === 'string' ? body.businessName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const industry = typeof body.industry === 'string' ? body.industry.trim() : '';
    const problem = typeof body.problem === 'string' ? body.problem.trim() : '';
    const consent = Boolean(body.consent);
    const turnstileToken = typeof body.turnstileToken === 'string' ? body.turnstileToken : '';

    // Server-side validation (WhatsApp/Phone-first for Kerala plant owners)
    if (!name || name.length > 100) {
      return new Response(
        JSON.stringify({ error: 'Please provide your name (maximum 100 characters).' }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    if (!phone || phone.length > 30) {
      return new Response(
        JSON.stringify({ error: 'Please provide a valid WhatsApp or phone number.' }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    if (businessName && businessName.length > 140) {
      return new Response(
        JSON.stringify({ error: 'Business name is too long (maximum 140 characters).' }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && (!emailRegex.test(email) || email.length > 150)) {
      return new Response(
        JSON.stringify({ error: 'Please provide a valid email address.' }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    if (problem && problem.length > 3000) {
      return new Response(
        JSON.stringify({
          error: 'Please shorten your note to under 3,000 characters.'
        }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    if (!consent) {
      return new Response(
        JSON.stringify({ error: 'Please confirm that we may use these details to respond to your enquiry.' }),
        { status: 400, headers: JSON_HEADERS }
      );
    }

    // Optional Cloudflare Turnstile verification
    if (env.CF_TURNSTILE_SECRET_KEY) {
      if (!turnstileToken) {
        return new Response(
          JSON.stringify({ error: 'Verification challenge missing. Please try again.' }),
          { status: 403, headers: JSON_HEADERS }
        );
      }

      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: env.CF_TURNSTILE_SECRET_KEY,
          response: turnstileToken,
          remoteip: ip
        })
      });

      const verifyData = (await verifyRes.json()) as { success: boolean };
      if (!verifyData.success) {
        return new Response(
          JSON.stringify({ error: 'Spam verification failed. Please try again.' }),
          { status: 403, headers: JSON_HEADERS }
        );
      }
    }

    const referenceId = `SW-${Date.now().toString(36).toUpperCase()}`;

    // Honest unconfigured state when Resend email delivery credentials are missing
    if (!env.RESEND_API_KEY || !env.CONTACT_EMAIL_TO || !env.CONTACT_EMAIL_FROM) {
      console.log(`[UNCONFIGURED_BACKEND] Sanchara Works enquiry validated: ${referenceId}`);
      return new Response(
        JSON.stringify({
          success: false,
          unconfigured: true,
          referenceId,
          error:
            'Email delivery is not configured on this environment yet (set RESEND_API_KEY, CONTACT_EMAIL_TO, and CONTACT_EMAIL_FROM). Please send your enquiry via WhatsApp or email below.'
        }),
        { status: 503, headers: JSON_HEADERS }
      );
    }

    const emailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #F4F1EA; color: #171B18; padding: 32px; border: 1px solid #CFC8B8;">
        <div style="border-bottom: 2px solid #17362A; padding-bottom: 16px; margin-bottom: 24px;">
          <strong style="color: #17362A; font-size: 16px; letter-spacing: 0.04em;">SANCHARA WORKS: WORKFLOW ENQUIRY</strong>
          <div style="color: #525B54; font-size: 12px; margin-top: 4px;">Reference: ${escapeHtml(referenceId)}</div>
        </div>
        <p style="margin: 6px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin: 6px 0;"><strong>WhatsApp / Phone:</strong> ${escapeHtml(phone)}</p>
        <p style="margin: 6px 0;"><strong>Plant Type:</strong> ${escapeHtml(industry || 'Not specified')}</p>
        <p style="margin: 6px 0;"><strong>Business:</strong> ${escapeHtml(businessName || 'Not provided')}</p>
        <p style="margin: 6px 0;"><strong>Email:</strong> ${email ? `<a href="mailto:${escapeHtml(email)}" style="color: #17362A;">${escapeHtml(email)}</a>` : 'Not provided'}</p>
        <hr style="border: none; border-top: 1px solid #CFC8B8; margin: 20px 0;" />
        <p style="margin: 0 0 8px 0;"><strong>Batch / Register Note:</strong></p>
        <p style="white-space: pre-wrap; color: #171B18; background: #FBFAF6; padding: 16px; border: 1px solid #DFD9CC; margin: 0;">${escapeHtml(problem || 'Requested a 15-min pipeline walkthrough.')}</p>
      </div>
    `;

    const resendPayload: Record<string, unknown> = {
      from: env.CONTACT_EMAIL_FROM,
      to: env.CONTACT_EMAIL_TO,
      subject: `[Sanchara Works] Walkthrough request: ${industry || 'Plant'} - ${businessName || name} (${referenceId})`,
      html: emailHtml
    };
    if (email) resendPayload.reply_to = email;

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(resendPayload)
    });

    if (!resendRes.ok) {
      return new Response(
        JSON.stringify({
          error: 'Could not deliver your enquiry through the mail service. Please try WhatsApp or email directly.'
        }),
        { status: 502, headers: JSON_HEADERS }
      );
    }

    return new Response(
      JSON.stringify({
        success: true,
        referenceId,
        message: 'Your enquiry has been sent to Sanchara Works.'
      }),
      { status: 200, headers: JSON_HEADERS }
    );
  } catch {
    return new Response(
      JSON.stringify({ error: 'Unable to process your enquiry right now. Please try again.' }),
      { status: 500, headers: JSON_HEADERS }
    );
  }
}
