const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  await page.goto('http://localhost:8080');
  
  try {
    await page.waitForSelector('#drivingSimSection', { timeout: 10000 });
    
    const buttonInfo = await page.evaluate(() => {
      const btn = document.querySelector('.sim-play-btn');
      const card = document.querySelector('.sim-teaser-card');
      const content = document.querySelector('.sim-teaser-content');
      const header = document.querySelector('#drivingSimSection .section-header');
      
      if (!btn) return "Button not found in DOM!";
      
      return {
        buttonHTML: btn.outerHTML,
        buttonVisible: window.getComputedStyle(btn).display !== 'none' && window.getComputedStyle(btn).opacity !== '0',
        cardOpacity: card ? window.getComputedStyle(card).opacity : 'no card',
        headerOpacity: header ? window.getComputedStyle(header).opacity : 'no header',
        headerVisible: header ? window.getComputedStyle(header).display !== 'none' : false,
        sectionHtmlLength: document.getElementById('drivingSimSection').innerHTML.length
      };
    });
    
    console.log("Button Info:", JSON.stringify(buttonInfo, null, 2));
    
  } catch (e) {
    console.log("Error waiting for section:", e.message);
  }
  
  await browser.close();
})();
