const fs = require('fs');

async function download() {
  try {
    const res = await fetch('https://api.cobalt.tools/api/json', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        url: 'https://www.instagram.com/reel/DNChZ4OJwDt/'
      })
    });
    const data = await res.json();
    if (data.status === 'error' || !data.url) {
      console.error('Error fetching video URL:', data);
      return;
    }
    
    console.log('Video URL:', data.url);
    const videoRes = await fetch(data.url);
    if (!videoRes.ok) throw new Error(`HTTP error! status: ${videoRes.status}`);
    const buffer = await videoRes.arrayBuffer();
    fs.writeFileSync('reel.mp4', Buffer.from(buffer));
    console.log('Successfully downloaded to reel.mp4');
  } catch(e) {
    console.error(e);
  }
}
download();
