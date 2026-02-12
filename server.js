const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

const STOPWORDS = new Set([
  'a','about','above','after','again','against','all','am','an','and','any','are','as','at','be','because','been','before','being','below','between','both','but','by','can','could','did','do','does','doing','down','during','each','few','for','from','further','had','has','have','having','he','her','here','hers','herself','him','himself','his','how','i','if','in','into','is','it','its','itself','just','me','more','most','my','myself','no','nor','not','now','of','off','on','once','only','or','other','our','ours','ourselves','out','over','own','same','she','should','so','some','such','than','that','the','their','theirs','them','themselves','then','there','these','they','this','those','through','to','too','under','until','up','very','was','we','were','what','when','where','which','while','who','whom','why','with','would','you','your','yours','yourself','yourselves'
]);

const GENERIC_WORDS = new Set([
  'article','blog','content','transcript','video','videos','youtube',
  'explains','explained','covers','cover','things','thing'
]);

function cleanText(text) {
  return text.replace(/\s+/g, ' ').trim();
}

function splitSentences(text) {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20);
}

function extractKeywords(text, limit = 8) {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 3 && !STOPWORDS.has(w) && !GENERIC_WORDS.has(w));

  const counts = new Map();
  for (const word of words) {
    counts.set(word, (counts.get(word) || 0) + 1);
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([word]) => word);
}

function toTitleCase(input) {
  return input
    .split(' ')
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w))
    .join(' ');
}

function suggestTitles(rawText) {
  const text = cleanText(rawText);
  const sentences = splitSentences(text);
  const keywords = extractKeywords(text, 8);

  if (!keywords.length) {
    return [];
  }

  const [k1 = 'Content', k2 = 'Ideas', k3 = 'Guide'] = keywords;
  const year = new Date().getFullYear();
  const leadSentence = sentences[0] ? sentences[0].slice(0, 70).trim() : null;

  const baseTitles = [
    `The Ultimate ${toTitleCase(k1)} Guide for ${year}`,
    `How to Master ${toTitleCase(k1)} and ${toTitleCase(k2)}`,
    `${toTitleCase(k1)} Explained: What Actually Works`,
    `From Zero to ${toTitleCase(k1)}: A Practical Roadmap`,
    `Top ${toTitleCase(k1)} Mistakes and How to Avoid Them`,
    `${toTitleCase(k1)} vs ${toTitleCase(k2)}: Which One Wins?`,
    `The ${toTitleCase(k1)} Playbook: ${toTitleCase(k2)} + ${toTitleCase(k3)}`,
    `What Nobody Tells You About ${toTitleCase(k1)}`,
    `${toTitleCase(k1)} in Plain English`,
    `A Simple Framework for Better ${toTitleCase(k1)}`
  ];

  if (leadSentence) {
    baseTitles.push(`${toTitleCase(k1)}: ${leadSentence.replace(/[.,!?;:]+$/, '')}`);
  }

  const uniqueTitles = [...new Set(baseTitles)];

  return uniqueTitles
    .map((title) => {
      const lower = title.toLowerCase();
      let score = 0;

      for (const kw of keywords.slice(0, 5)) {
        if (lower.includes(kw)) score += 2;
      }

      if (/how to|guide|playbook|framework|explained/.test(lower)) score += 2;
      if (title.length >= 40 && title.length <= 70) score += 2;
      if (/:/.test(title)) score += 1;
      if (/mistakes|wins|ultimate|nobody/.test(lower)) score += 1;

      return { title, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 7);
}

function sendJson(res, statusCode, data) {
  const payload = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(payload),
    'Access-Control-Allow-Origin': '*'
  });
  res.end(payload);
}

function serveStatic(req, res) {
  const parsed = req.url === '/' ? '/index.html' : req.url;
  const safePath = path.normalize(parsed).replace(/^\/+/g, '');
  const filePath = path.join(PUBLIC_DIR, safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }

    const ext = path.extname(filePath);
    const typeMap = {
      '.html': 'text/html; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.js': 'application/javascript; charset=utf-8'
    };

    res.writeHead(200, { 'Content-Type': typeMap[ext] || 'text/plain; charset=utf-8' });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end();
    return;
  }

  if (req.url === '/api/suggest-titles' && req.method === 'POST') {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        req.socket.destroy();
      }
    });

    req.on('end', () => {
      try {
        const parsed = JSON.parse(body || '{}');
        const input = typeof parsed.content === 'string' ? parsed.content.trim() : '';

        if (input.length < 80) {
          sendJson(res, 400, { error: 'Please paste at least 80 characters of content.' });
          return;
        }

        const suggestions = suggestTitles(input);

        if (!suggestions.length) {
          sendJson(res, 200, {
            suggestions: [{ title: 'A Better Title for Your Content', score: 1 }]
          });
          return;
        }

        sendJson(res, 200, { suggestions });
      } catch (error) {
        sendJson(res, 400, { error: 'Invalid JSON payload.' });
      }
    });
    return;
  }

  if (req.method === 'GET') {
    serveStatic(req, res);
    return;
  }

  res.writeHead(405);
  res.end('Method not allowed');
});

server.listen(PORT, () => {
  console.log(`Title suggester running at http://localhost:${PORT}`);
});
