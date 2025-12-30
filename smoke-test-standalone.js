const { chromium } = require('playwright');

async function smokeTest() {
  console.log('Starting smoke test...');
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  const baseUrl = 'http://localhost:3000';
  const pagesToTest = [
    { name: 'Homepage', path: '/' },
    { name: 'Login', path: '/auth/login' },
    { name: 'Register', path: '/auth/register' },
    { name: 'Search', path: '/search' },
  ];

  let passed = 0;
  let failed = 0;

  for (const pageInfo of pagesToTest) {
    try {
      console.log(`Testing ${pageInfo.name}...`);
      const response = await page.goto(`${baseUrl}${pageInfo.path}`, { 
        waitUntil: 'networkidle',
        timeout: 30000 
      });

      if (response && response.status() === 200) {
        console.log(`✓ ${pageInfo.name} loaded successfully (${response.status()})`);
        passed++;
      } else {
        console.log(`✗ ${pageInfo.name} failed with status: ${response ? response.status() : 'No response'}`);
        failed++;
      }
    } catch (error) {
      console.log(`✗ ${pageInfo.name} error: ${error.message}`);
      failed++;
    }
  }

  // Test dynamic listing page with a mock ID
  try {
    console.log('Testing Listing page...');
    const response = await page.goto(`${baseUrl}/listings/1`, { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });

    if (response && response.status() === 200) {
      console.log(`✓ Listing page loaded successfully (${response.status()})`);
      passed++;
    } else {
      console.log(`✗ Listing page failed with status: ${response ? response.status() : 'No response'}`);
      failed++;
    }
  } catch (error) {
    console.log(`✗ Listing page error: ${error.message}`);
    failed++;
  }

  await browser.close();

  console.log('\n--- Smoke Test Results ---');
  console.log(`Passed: ${passed}`);
  console.log(`Failed: ${failed}`);
  console.log(`Total: ${pagesToTest.length + 1}`);

  if (failed === 0) {
    console.log('✓ All smoke tests passed!');
    process.exit(0);
  } else {
    console.log('✗ Some tests failed.');
    process.exit(1);
  }
}

smokeTest().catch(error => {
  console.error('Smoke test failed:', error);
  process.exit(1);
});