import google from 'googlethis';
async function main() {
  const options = { page: 0, safe: false };
  const response = await google.image('woman meditating facing away mountains braid gray shirt rock mist', options);
  console.log(response.slice(0, 10).map(r => r.url).join('\n'));
}
main();
