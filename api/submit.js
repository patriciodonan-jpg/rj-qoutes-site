// POST /api/submit  — saves one follower quote to the Supabase "submissions" table.
const supabaseConfig = require('./_supabase');

const MOODS = ['sea', 'grit', 'friendship', 'memories', 'healing', 'focus', 'worth', 'dreams'];
const HANDLE = /^[A-Za-z0-9._]{2,24}$/;

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Use the form on the site to send a quote.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = null; }
  }
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ error: 'That did not look like a quote. Please try again.' });
  }

  // Hidden trap field: real people leave it empty, bots fill it in. Pretend it worked.
  if (body.website) return res.status(200).json({ ok: true });

  const mood = String(body.mood || '').toLowerCase();
  const quote = String(body.quote || '').replace(/\s+/g, ' ').trim();
  const handle = String(body.handle || '').trim().replace(/^@/, '');

  if (!MOODS.includes(mood)) return res.status(400).json({ error: 'Pick the idea your quote belongs to.' });
  if (quote.length < 8) return res.status(400).json({ error: 'Write a little more. Quotes need at least 8 characters.' });
  if (quote.length > 280) return res.status(400).json({ error: 'Keep it under 280 characters.' });
  if (!HANDLE.test(handle)) return res.status(400).json({ error: 'Use your TikTok account name: letters, numbers, dots and underscores only.' });
  if (body.agree !== true) return res.status(400).json({ error: 'Tick the box so I know you follow and agree.' });

  const db = supabaseConfig();
  if (!db.ok) {
    console.error('submit: SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is missing');
    return res.status(500).json({ error: 'Sending is not switched on yet. Please try again later.' });
  }

  try {
    const r = await fetch(db.url + '/rest/v1/submissions', {
      method: 'POST',
      headers: {
        apikey: db.key,
        Authorization: 'Bearer ' + db.key,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({ mood, quote, handle, agreed: true })
    });
    // 409 means this exact quote from this account is already saved. Treat it as success.
    if (r.ok || r.status === 409) return res.status(200).json({ ok: true });
    console.error('submit: Supabase answered', r.status, await r.text());
    return res.status(502).json({ error: 'Could not save your quote. Please try again in a minute.' });
  } catch (e) {
    console.error('submit: request failed', e);
    return res.status(502).json({ error: 'Could not save your quote. Please try again in a minute.' });
  }
};
