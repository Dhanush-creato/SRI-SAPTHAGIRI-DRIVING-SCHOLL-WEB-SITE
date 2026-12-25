const { createCanvas, loadImage } = require('@napi-rs/canvas');
const fs = require('fs');
const path = require('path');

async function removeWhiteBg(inputPath, outputPath, threshold = 240) {
  const img = await loadImage(inputPath);
  const canvas = createCanvas(img.width, img.height);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const imageData = ctx.getImageData(0, 0, img.width, img.height);
  const data = imageData.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i+1], b = data[i+2];
    // If pixel is near-white, make it transparent
    if (r > threshold && g > threshold && b > threshold) {
      data[i + 3] = 0; // alpha = 0 (transparent)
    }
  }

  ctx.putImageData(imageData, 0, 0);
  const pngBuffer = canvas.toBuffer('image/png');
  fs.writeFileSync(outputPath, pngBuffer);
  console.log(`Done! Saved to ${outputPath}`);
}

removeWhiteBg('car.jpg', 'car_transparent.png', 235).catch(console.error);
