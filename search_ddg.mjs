import https from 'https';

const query = 'site:unsplash.com "woman" "mountain" "rock" "braid"';
const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;

https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' } }, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // try to match the result snippet texts and URLs
    const matches = [...data.matchAll(/class="result__snippet[^>]+>(.*?)<\/a>/g)].map(m => m[1]);
    const urls = [...data.matchAll(/https:\/\/unsplash\.com\/photos\/([a-zA-Z0-9\-]+)/g)].map(m => m[1]);
    console.log("URLs:", Array.from(new Set(urls)).slice(0, 5));
  });
}).on('error', err => {
  console.log('Error:', err.message);
});
