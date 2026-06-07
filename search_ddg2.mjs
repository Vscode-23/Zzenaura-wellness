import https from 'https';

const query = 'site:unsplash.com "meditating" "mountain" "braid"';
const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`;

https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' } }, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log(data);
  });
}).on('error', err => {
  console.log('Error:', err.message);
});
