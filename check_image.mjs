import https from 'https';

const ids = [
  '1543947640-a5ec5813b329',
  '1621762003338-b8ebd2c87d2e',
  '1664888257376-7f0b72722e88',
  '1645810805616-7aa00d93c021',
  '1654531802344-ba2b2ca67699',
  '1641695343739-6dd309bbced1',
  '1607862111566-748bcc7be5ee',
  '1577253313708-cab167d2c474',
];

ids.reduce((p, id) => p.then(() => new Promise(resolve => {
  https.get(`https://unsplash.com/photos/${id}`, res => {
    let data = '';
    res.on('data', d => data += d);
    res.on('end', () => {
      const match = data.match(/<title>(.*?)<\/title>/);
      console.log(id, match ? match[1] : 'no title');
      resolve();
    });
  });
})), Promise.resolve());
