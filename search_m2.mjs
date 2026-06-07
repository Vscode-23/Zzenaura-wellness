import google from 'googlethis';
async function main() {
  const options = { page: 0, safe: false, additional_params: { hl: 'en' } };
  const response = await google.image('woman meditating cross legged mountain mist braid dark grey shirt stock photo', options);
  console.log(response.slice(0, 10).map(r => r.url).join('\n'));
}
main();
