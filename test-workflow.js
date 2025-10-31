/**
 * n8n Dynamic Slide Builder - Test Script
 * 
 * This script demonstrates how to call the n8n workflow
 * to generate dynamic HTML presentations.
 * 
 * Usage:
 *   node test-workflow.js
 * 
 * Requirements:
 *   - Node.js 14+
 *   - Active n8n instance with workflow deployed
 */

const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Configuration
const CONFIG = {
  // Replace with your n8n webhook URL
  webhookUrl: 'http://localhost:5678/webhook/generate-slides',
  
  // Test scenarios
  scenarios: [
    {
      name: 'Corporate Presentation',
      payload: {
        topic: 'Q4 Business Review',
        brand_name: 'TechCorp',
        brand_logo: 'https://via.placeholder.com/150x50/AA73FD/ffffff?text=TechCorp',
        slide_count: 6,
        user_email: 'ceo@techcorp.com'
      }
    },
    {
      name: 'Startup Pitch Deck',
      payload: {
        topic: 'Seed Funding Pitch',
        brand_name: 'StartupXYZ',
        brand_logo: 'https://via.placeholder.com/150x50/821BF3/ffffff?text=StartupXYZ',
        slide_count: 10,
        user_email: 'founder@startupxyz.com'
      }
    },
    {
      name: 'Product Launch',
      payload: {
        topic: 'New AI Product Launch',
        brand_name: 'InnovateLabs',
        brand_logo: 'https://via.placeholder.com/150x50/AA73FD/ffffff?text=InnovateLabs',
        slide_count: 8,
        user_email: 'product@innovatelabs.com'
      }
    },
    {
      name: 'Training Workshop',
      payload: {
        topic: 'AI Enablement Workshop',
        brand_name: 'Solutions+',
        brand_logo: 'https://via.placeholder.com/150x50/821BF3/ffffff?text=Solutions%2B',
        slide_count: 12,
        user_email: 'training@solutionsplus.com'
      }
    }
  ]
};

/**
 * Make HTTP/HTTPS POST request
 */
function makeRequest(url, data) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const isHttps = urlObj.protocol === 'https:';
    const client = isHttps ? https : http;
    
    const postData = JSON.stringify(data);
    
    const options = {
      hostname: urlObj.hostname,
      port: urlObj.port || (isHttps ? 443 : 80),
      path: urlObj.pathname + urlObj.search,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };
    
    const req = client.request(options, (res) => {
      let body = '';
      
      res.on('data', (chunk) => {
        body += chunk;
      });
      
      res.on('end', () => {
        try {
          const response = JSON.parse(body);
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: response
          });
        } catch (e) {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: body
          });
        }
      });
    });
    
    req.on('error', (e) => {
      reject(e);
    });
    
    req.write(postData);
    req.end();
  });
}

/**
 * Save HTML to file
 */
function saveHtml(filename, html) {
  const outputDir = path.join(__dirname, 'generated-presentations');
  
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  const filepath = path.join(outputDir, filename);
  fs.writeFileSync(filepath, html, 'utf8');
  
  return filepath;
}

/**
 * Format duration in human-readable format
 */
function formatDuration(ms) {
  if (ms < 1000) return `${ms}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`;
  return `${Math.floor(ms / 60000)}m ${Math.floor((ms % 60000) / 1000)}s`;
}

/**
 * Run a single test scenario
 */
async function runScenario(scenario) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`🎬 Running: ${scenario.name}`);
  console.log(`${'='.repeat(60)}`);
  
  console.log('\n📤 Request Payload:');
  console.log(JSON.stringify(scenario.payload, null, 2));
  
  const startTime = Date.now();
  
  try {
    console.log('\n⏳ Sending request to n8n workflow...');
    const response = await makeRequest(CONFIG.webhookUrl, scenario.payload);
    
    const duration = Date.now() - startTime;
    
    console.log(`\n✅ Response received (${response.statusCode}) in ${formatDuration(duration)}`);
    
    if (response.statusCode === 200 || response.statusCode === 201) {
      console.log('\n📊 Response Data:');
      console.log(JSON.stringify(response.body, null, 2));
      
      // If response includes HTML, save it
      if (response.body.data && response.body.data.html_preview) {
        const filename = `${scenario.payload.topic.replace(/[^a-z0-9]/gi, '-').toLowerCase()}-${Date.now()}.html`;
        
        // Note: The workflow returns a preview, not full HTML
        // In production, you'd fetch the full HTML from the file/drive
        console.log(`\n💾 HTML preview available (first 500 chars shown in response)`);
        console.log(`   Full HTML would be saved to: generated-presentations/${filename}`);
      }
      
      // Display slide metadata
      if (response.body.data && response.body.data.slides) {
        console.log('\n📑 Generated Slides:');
        response.body.data.slides.forEach((slide, idx) => {
          console.log(`   ${idx + 1}. [${slide.type.toUpperCase()}] ${slide.title}`);
        });
      }
      
      return {
        success: true,
        scenario: scenario.name,
        duration,
        slideCount: response.body.data?.slide_count || 0
      };
    } else {
      console.log(`\n❌ Request failed with status ${response.statusCode}`);
      console.log('Response:', response.body);
      
      return {
        success: false,
        scenario: scenario.name,
        duration,
        error: `HTTP ${response.statusCode}`
      };
    }
  } catch (error) {
    const duration = Date.now() - startTime;
    
    console.log(`\n❌ Error: ${error.message}`);
    console.error(error);
    
    return {
      success: false,
      scenario: scenario.name,
      duration,
      error: error.message
    };
  }
}

/**
 * Run all test scenarios
 */
async function runAllTests() {
  console.log('\n🚀 n8n Dynamic Slide Builder - Test Suite');
  console.log(`📍 Webhook URL: ${CONFIG.webhookUrl}`);
  console.log(`🧪 Test Scenarios: ${CONFIG.scenarios.length}`);
  
  const results = [];
  
  for (const scenario of CONFIG.scenarios) {
    const result = await runScenario(scenario);
    results.push(result);
    
    // Wait between tests to avoid rate limiting
    if (CONFIG.scenarios.indexOf(scenario) < CONFIG.scenarios.length - 1) {
      console.log('\n⏸️  Waiting 2 seconds before next test...');
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  
  // Summary
  console.log(`\n\n${'='.repeat(60)}`);
  console.log('📊 TEST SUMMARY');
  console.log(`${'='.repeat(60)}\n`);
  
  const successful = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;
  const totalDuration = results.reduce((sum, r) => sum + r.duration, 0);
  const avgDuration = totalDuration / results.length;
  
  console.log(`✅ Successful: ${successful}/${results.length}`);
  console.log(`❌ Failed: ${failed}/${results.length}`);
  console.log(`⏱️  Total Time: ${formatDuration(totalDuration)}`);
  console.log(`⏱️  Average Time: ${formatDuration(avgDuration)}`);
  
  console.log('\n📋 Detailed Results:\n');
  results.forEach((result, idx) => {
    const icon = result.success ? '✅' : '❌';
    const status = result.success ? 'SUCCESS' : `FAILED (${result.error})`;
    const slides = result.slideCount ? ` - ${result.slideCount} slides` : '';
    
    console.log(`${icon} ${idx + 1}. ${result.scenario}`);
    console.log(`   Status: ${status}`);
    console.log(`   Duration: ${formatDuration(result.duration)}${slides}`);
  });
  
  console.log('\n' + '='.repeat(60) + '\n');
  
  // Exit with appropriate code
  process.exit(failed > 0 ? 1 : 0);
}

/**
 * Run interactive mode
 */
async function runInteractive() {
  const readline = require('readline');
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  console.log('\n🎨 n8n Dynamic Slide Builder - Interactive Mode\n');
  
  const prompt = (question) => new Promise((resolve) => {
    rl.question(question, resolve);
  });
  
  try {
    const topic = await prompt('📝 Presentation Topic: ');
    const brand = await prompt('🏢 Brand Name: ');
    const slideCount = await prompt('📊 Number of Slides (default: 5): ');
    const email = await prompt('📧 Email (optional): ');
    
    const payload = {
      topic: topic || 'Custom Presentation',
      brand_name: brand || 'Company',
      slide_count: parseInt(slideCount) || 5,
      user_email: email || undefined
    };
    
    rl.close();
    
    const scenario = {
      name: 'Interactive Test',
      payload
    };
    
    await runScenario(scenario);
  } catch (error) {
    console.error('Error in interactive mode:', error);
    rl.close();
    process.exit(1);
  }
}

/**
 * Main entry point
 */
async function main() {
  const args = process.argv.slice(2);
  
  if (args.includes('--help') || args.includes('-h')) {
    console.log(`
n8n Dynamic Slide Builder - Test Script

Usage:
  node test-workflow.js [options]

Options:
  --interactive, -i    Run in interactive mode (prompt for input)
  --scenario <name>    Run a specific scenario by name
  --url <url>          Override webhook URL
  --help, -h           Show this help message

Examples:
  node test-workflow.js
  node test-workflow.js --interactive
  node test-workflow.js --scenario "Corporate Presentation"
  node test-workflow.js --url http://localhost:5678/webhook/generate-slides
    `);
    process.exit(0);
  }
  
  // Override webhook URL if provided
  const urlIndex = args.indexOf('--url');
  if (urlIndex !== -1 && args[urlIndex + 1]) {
    CONFIG.webhookUrl = args[urlIndex + 1];
  }
  
  // Run specific scenario
  const scenarioIndex = args.indexOf('--scenario');
  if (scenarioIndex !== -1 && args[scenarioIndex + 1]) {
    const scenarioName = args[scenarioIndex + 1];
    const scenario = CONFIG.scenarios.find(s => s.name === scenarioName);
    
    if (scenario) {
      await runScenario(scenario);
    } else {
      console.error(`❌ Scenario "${scenarioName}" not found`);
      console.log('\nAvailable scenarios:');
      CONFIG.scenarios.forEach(s => console.log(`  - ${s.name}`));
      process.exit(1);
    }
    return;
  }
  
  // Interactive mode
  if (args.includes('--interactive') || args.includes('-i')) {
    await runInteractive();
    return;
  }
  
  // Default: run all tests
  await runAllTests();
}

// Run if called directly
if (require.main === module) {
  main().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}

module.exports = { makeRequest, runScenario, saveHtml };




