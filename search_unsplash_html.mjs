import https from 'https';

const query = "meditating mountain back";
const url = `https://unsplash.com/s/photos/${encodeURIComponent(query).replace(/%20/g, '-')}`;

https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' } }, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // try finding regex match for photo id
    // <img src="https://images.unsplash.com/photo-151745...?" alt="..."/>
    const matches = [...data.matchAll(/images\.unsplash\.com\/photo-([a-zA-Z0-9\-]+)[^"]*?"[^>]*?alt="([^"]+)"/g)];
    const results = matches.slice(0, 10).map(m => ({
      id: m[1],
      alt: m[2]
    }));
    console.log(JSON.stringify(results, null, 2));
  });
}).on('error', err => {
  console.log('Error:', err.message);
});
