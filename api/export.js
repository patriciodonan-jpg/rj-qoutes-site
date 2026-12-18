// POST /api/export  — password-protected. Returns every saved quote as a CSV file
// (or as JSON for the preview on the /admin page). Sorted by idea, newest first.
const crypto = require('crypto');
const supabaseConfig = require('./_supabase');

const LABELS = { sea: 'Courage', grit: 'Grit', friendship: 'Friendship', memories: 'Memories', healing: 'Healing', focus: 'Focus', worth: 'Worth', dreams: 'Dreams' };

function samePassword(a, b) {
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}
// Wraps a value for CSV. Text that starts like a spreadsheet formula gets a leading apostrophe.
function cell(v, trusted) {
  let s = String(v == null ? '' : v);
  if (!trusted && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Use the admin page.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = null; }
  }

  const admin = process.env.ADMIN_PASSWORD;
  if (!admin) return res.status(500).json({ error: 'ADMIN_PASSWORD is not set in Vercel yet.' });
  if (!body || !samePassword(body.password || '', admin)) {
    await new Promise((r) => setTimeout(r, 700)); // slows down password guessing
    return res.status(401).json({ error: 'Wrong password.' });
  }

  const db = supabaseConfig();
  if (!db.ok) return res.status(500).json({ error: 'Supabase settings are missing in Vercel (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY).' });

  try {
    const r = await fetch(
      db.url + '/rest/v1/submissions?select=id,created_at,mood,handle,quote,status&order=mood.asc,created_at.desc&limit=10000',
      { headers: { apikey: db.key, Authorization: 'Bearer ' + db.key } }
    );
    if (!r.ok) {
      console.error('export: Supabase answered', r.status, await r.text());
      return res.status(502).json({ error: 'Could not read the saved quotes. Check the table exists.' });
    }
    const rows = await r.json();

    if (body.format === 'json') {
      return res.status(200).json({ rows: rows.map((x) => ({ ...x, idea: LABELS[x.mood] || x.mood })) });
    }

    const lines = [['Idea', 'TikTok account', 'Quote', 'Date (UTC)', 'Status'].map((h) => cell(h, true)).join(',')];
    rows.forEach((x) => {
      const when = String(x.created_at || '').replace('T', ' ').slice(0, 16);
      lines.push([
        cell(LABELS[x.mood] || x.mood, true),
        cell('@' + x.handle, true),
        cell(x.quote),
        cell(when, true),
        cell(x.status, true)
      ].join(','));
    });
    const day = new Date().toISOString().slice(0, 10);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="quote-submissions-' + day + '.csv"');
    return res.status(200).send('\uFEFF' + lines.join('\r\n') + '\r\n');
  } catch (e) {
    console.error('export: request failed', e);
    return res.status(502).json({ error: 'Could not read the saved quotes.' });
  }
};
