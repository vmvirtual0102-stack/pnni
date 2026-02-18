import fs from 'fs';
import https from 'https';
import path from 'path';

const url = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Panini_Group_logo.svg/1280px-Panini_Group_logo.svg.png";
const dest = path.join(process.cwd(), 'public', 'panini-logo.png');

const file = fs.createWriteStream(dest);

const options = {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
  }
};

https.get(url, options, (response) => {
  if (response.statusCode !== 200) {
    console.error(`Failed to download: ${response.statusCode}`);
    return;
  }
  response.pipe(file);
  file.on('finish', () => {
    file.close();
    console.log('Download completed');
  });
}).on('error', (err) => {
  fs.unlink(dest, () => {}); 
  console.error(`Error: ${err.message}`);
});
