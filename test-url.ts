import https from 'node:https';

const url = process.argv[2];
https.get(url, (res) => {
  console.log('STATUS:', res.statusCode);
}).on('error', (e) => {
  console.error(e);
});
