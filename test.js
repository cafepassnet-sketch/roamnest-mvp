const { chromium } = require('playwright');

async function testRoamNest() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const errors = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error' && !msg.text().includes('next-auth')) {
      errors.push(`Console Error: ${msg.text()}`);
    }
  });

  page.on('pageerror', (error) => {
    if (!error.message.includes('next-auth')) {
      errors.push(`Page Error: ${error.message}`);
    }
  });

  try {
    console.log('Testing homepage...');
    await page.goto('http://localhost:3001', { waitUntil: 'networkidle' });
    console.log('Homepage loaded successfully');

    console.log('Testing search page...');
    await page.goto('http://localhost:3001/search', { waitUntil: 'networkidle' });
    console.log('Search page loaded successfully');

    console.log('Testing listing detail page...');
    await page.goto('http://localhost:3001/listings/1', { waitUntil: 'networkidle' });
    console.log('Listing detail page loaded successfully');

    console.log('Testing login page...');
    await page.goto('http://localhost:3001/auth/login', { waitUntil: 'networkidle' });
    console.log('Login page loaded successfully');

    console.log('Testing register page...');
    await page.goto('http://localhost:3001/auth/register', { waitUntil: 'networkidle' });
    console.log('Register page loaded successfully');

    if (errors.length > 0) {
      console.log('\nErrors found:');
      errors.forEach((err) => console.log(err));
    } else {
      console.log('\nAll pages loaded without errors!');
    }

  } catch (error) {
    console.error('Test failed:', error.message);
  } finally {
    await browser.close();
  }
}

testRoamNest();
