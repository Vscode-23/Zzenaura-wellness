import https from 'https';

const query = "woman meditating mountain back";
const url = `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(query)}&per_page=15`;

https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      const results = json.results?.map(r => ({
        id: r.id,
        desc: r.description || r.alt_description,
        user: r.user.name,
      })) || [];
      console.log(JSON.stringify(results, null, 2));
    } catch (e) {
      console.log('Error parsing JSON:', e.message);
    }
  });
}).on('error', err => {
  console.log('Error:', err.message);
});
