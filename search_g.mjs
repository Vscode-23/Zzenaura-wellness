import google from 'googlethis';
import https from 'https';

async function main() {
  const options = {
    page: 0, 
    safe: false, 
    additional_params: { hl: 'en' }
  }
  
  const response = await google.image('unsplash woman meditating mountain back gray shirt braid', options);
  
  const extractId = (url) => {
    const match = url.match(/photo-([a-zA-Z0-9\-]+)/);
    return match ? match[1] : null;
  };

  const ids = [...new Set(response.map(r => extractId(r.url)).filter(id => id))];
  
  if (ids.length === 0) {
      console.log('No ids found');
      console.log(response.map(r => r.url).join('\n'));
      return;
  }

  console.log("Found ids:", ids);
}
main();
