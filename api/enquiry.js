// Vercel Serverless Function for Contact / Enquiry submissions with multipart/form-data file attachments.
// Supports up to 5 files (up to 25 MB validation ceiling per file; note Vercel serverless HTTP payload limit is 4.5 MB total).
// Requires RESEND_API_KEY (or ENQUIRY_WEBHOOK_URL) to deliver enquiries & attachments to ladhanimetalalloys@gmail.com.

export const config = {
  api: {
    bodyParser: false,
  },
};

const MAX_FILES = 5;
const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.pdf', '.dwg', '.xls', '.xlsx', '.png', '.jpg', '.jpeg'];
const RECIPIENT_EMAIL = process.env.ENQUIRY_TO_EMAIL || 'ladhanimetalalloys@gmail.com';
const FROM_EMAIL = process.env.ENQUIRY_FROM_EMAIL || 'Ladhani Metal Alloys <onboarding@resend.dev>';

function isAllowedFilename(filename = '') {
  const lower = filename.toLowerCase();
  return ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
}

function validateIndianMobile(value = '') {
  const cleaned = String(value).replace(/[\s\-()]/g, '').replace(/^(\+?91|0)/, '');
  return /^[6-9]\d{9}$/.test(cleaned);
}

function validateEmail(value = '') {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim());
}

function parseMultipart(buffer, boundary) {
  const boundaryBuf = Buffer.from(`--${boundary}`);
  const fields = {};
  const files = [];

  let start = buffer.indexOf(boundaryBuf);
  if (start === -1) return { fields, files };

  while (start !== -1) {
    start += boundaryBuf.length;
    if (buffer.slice(start, start + 2).toString() === '--') break;
    if (buffer.slice(start, start + 2).toString() === '\r\n') start += 2;

    const nextBoundary = buffer.indexOf(boundaryBuf, start);
    if (nextBoundary === -1) break;

    const part = buffer.slice(start, nextBoundary - 2); // strip trailing CRLF before boundary
    const headerEnd = part.indexOf(Buffer.from('\r\n\r\n'));
    if (headerEnd === -1) {
      start = nextBoundary;
      continue;
    }

    const headerStr = part.slice(0, headerEnd).toString('utf8');
    const body = part.slice(headerEnd + 4);

    const nameMatch = headerStr.match(/name="([^"]+)"/i);
    const filenameMatch = headerStr.match(/filename="([^"]*)"/i);
    const typeMatch = headerStr.match(/Content-Type:\s*([^\r\n]+)/i);

    if (nameMatch) {
      const fieldName = nameMatch[1];
      if (filenameMatch && filenameMatch[1]) {
        files.push({
          fieldName,
          filename: filenameMatch[1].split(/[\\/]/).pop(),
          contentType: (typeMatch?.[1] || 'application/octet-stream').trim(),
          buffer: body,
        });
      } else {
        fields[fieldName] = body.toString('utf8');
      }
    }

    start = nextBoundary;
  }

  return { fields, files };
}

async function readRawBody(req) {
  const chunks = [];
  let totalBytes = 0;
  const maxRequestBytes = MAX_FILES * MAX_FILE_SIZE_BYTES + 1024 * 1024;

  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > maxRequestBytes) {
      throw Object.assign(new Error('Total upload payload exceeds allowed limit.'), { statusCode: 413 });
    }
    chunks.push(buf);
  }
  return Buffer.concat(chunks);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed. Use POST.' });
  }

  try {
    const contentType = req.headers['content-type'] || '';
    const boundaryMatch = contentType.match(/boundary=(?:"([^"]+)"|([^;\s]+))/i);

    let fields = {};
    let files = [];

    if (boundaryMatch) {
      const boundary = boundaryMatch[1] || boundaryMatch[2];
      const raw = await readRawBody(req);
      ({ fields, files } = parseMultipart(raw, boundary));
    } else if (contentType.includes('application/json')) {
      const raw = await readRawBody(req);
      fields = JSON.parse(raw.toString('utf8') || '{}');
    } else {
      return res.status(400).json({
        ok: false,
        error: 'Unsupported Content-Type. Expected multipart/form-data.',
      });
    }

    const name = String(fields.name || '').trim();
    const phone = String(fields.phone || '').trim();
    const email = String(fields.email || '').trim();
    const product = String(fields.product || '').trim();
    const requirements = String(fields.requirements || '').trim();

    if (!name) {
      return res.status(400).json({ ok: false, error: 'Full Name is required.' });
    }
    if (!phone || !validateIndianMobile(phone)) {
      return res.status(400).json({ ok: false, error: 'Enter a valid 10-digit Indian mobile number.' });
    }
    if (!email || !validateEmail(email)) {
      return res.status(400).json({ ok: false, error: 'Enter a valid email address.' });
    }
    if (!product) {
      return res.status(400).json({ ok: false, error: 'Please select a product interest.' });
    }
    if (!requirements) {
      return res.status(400).json({ ok: false, error: 'Please describe your material requirements.' });
    }
    if (files.length > MAX_FILES) {
      return res.status(400).json({ ok: false, error: `Maximum ${MAX_FILES} files allowed per enquiry.` });
    }

    for (const file of files) {
      if (!isAllowedFilename(file.filename)) {
        return res.status(400).json({
          ok: false,
          error: `Unsupported file type for "${file.filename}". Allowed: PDF, DWG, XLS, XLSX, PNG, JPG, JPEG.`,
        });
      }
      if (file.buffer.length > MAX_FILE_SIZE_BYTES) {
        return res.status(400).json({
          ok: false,
          error: `File "${file.filename}" exceeds the 25 MB per-file limit.`,
        });
      }
    }

    const resendKey = process.env.RESEND_API_KEY;
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;

    if (!resendKey && !webhookUrl) {
      return res.status(503).json({
        ok: false,
        code: 'EMAIL_SERVICE_UNCONFIGURED',
        error:
          'Server email delivery is not configured yet (RESEND_API_KEY is missing). Please contact us directly by phone or WhatsApp below.',
      });
    }

    if (resendKey) {
      const resendPayload = {
        from: FROM_EMAIL,
        to: [RECIPIENT_EMAIL],
        reply_to: email,
        subject: `New Metal Enquiry: ${product} — ${name}`,
        text: [
          'New Industrial Enquiry — Ladhani Metal Alloys',
          '',
          `Full Name: ${name}`,
          `Phone: ${phone}`,
          `Email: ${email}`,
          `Product Interest: ${product}`,
          `Attachments: ${files.length}`,
          '',
          'Requirements:',
          requirements,
        ].join('\n'),
        attachments: files.map((f) => ({
          filename: f.filename,
          content: f.buffer.toString('base64'),
        })),
      };

      const emailResp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(resendPayload),
      });

      if (!emailResp.ok) {
        const errBody = await emailResp.text().catch(() => '');
        return res.status(502).json({
          ok: false,
          error: `Email delivery provider rejected the enquiry (${emailResp.status}). ${errBody}`.trim(),
        });
      }
    } else if (webhookUrl) {
      const form = new FormData();
      form.append('name', name);
      form.append('phone', phone);
      form.append('email', email);
      form.append('product', product);
      form.append('requirements', requirements);
      for (const f of files) {
        form.append('files', new Blob([f.buffer], { type: f.contentType }), f.filename);
      }
      const whResp = await fetch(webhookUrl, { method: 'POST', body: form });
      if (!whResp.ok) {
        return res.status(502).json({
          ok: false,
          error: `Enquiry webhook failed (${whResp.status}).`,
        });
      }
    }

    return res.status(200).json({
      ok: true,
      message: 'Enquiry submitted successfully.',
      attachmentCount: files.length,
    });
  } catch (err) {
    const status = err?.statusCode || 500;
    return res.status(status).json({
      ok: false,
      error: err?.message || 'Unexpected server error while processing your enquiry.',
    });
  }
}
