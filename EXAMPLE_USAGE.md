# 📖 Example Usage: n8n Dynamic Slide Builder

This document provides real-world examples of how to use the n8n Dynamic Slide Builder workflow.

---

## 🎯 Example 1: Corporate Q4 Review

### Request
```bash
curl -X POST https://your-n8n.com/webhook/generate-slides \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "Q4 2024 Business Review",
    "brand_name": "TechCorp",
    "brand_logo": "https://techcorp.com/logo.png",
    "slide_count": 8,
    "user_email": "ceo@techcorp.com"
  }'
```

### Expected Output

The AI will generate 8 slides with the following structure:

#### Slide 1: Cover
```html
<section class="slide active">
  <div class="brandbar">
    <div class="brand">
      <div class="logo">
        <img src="https://techcorp.com/logo.png" alt="TechCorp">
      </div>
      <div class="kicker">TechCorp</div>
    </div>
  </div>
  
  <div style="flex: 1; display: flex; flex-direction: column; justify-content: center;">
    <h1><span class="accent">Q4 2024</span> Business Review</h1>
    <div class="subtitle">Strategic insights and performance highlights</div>
  </div>
  
  <div class="footer">
    <div></div>
    <div class="nav">
      <button class="btn prev">←</button>
      <button class="btn next">→</button>
    </div>
    <div class="slide-number">Slide 1 of 8</div>
  </div>
</section>
```

#### Slide 2: Key Metrics
```html
<section class="slide">
  <div class="brandbar">
    <div class="brand">
      <div class="logo">
        <img src="https://techcorp.com/logo.png" alt="TechCorp">
      </div>
      <div class="kicker">Key Metrics</div>
    </div>
  </div>
  
  <h1>Q4 Performance</h1>
  <div class="glowline"></div>
  
  <div class="grid cols-4">
    <div class="card">
      <div class="h2">$12.5M</div>
      <div class="kicker">Revenue</div>
      <div class="muted">↑ 23% YoY</div>
    </div>
    <div class="card">
      <div class="h2">89%</div>
      <div class="kicker">Customer Satisfaction</div>
      <div class="muted">↑ 5% from Q3</div>
    </div>
    <div class="card">
      <div class="h2">1,250</div>
      <div class="kicker">New Customers</div>
      <div class="muted">↑ 18% YoY</div>
    </div>
    <div class="card">
      <div class="h2">42%</div>
      <div class="kicker">Profit Margin</div>
      <div class="muted">↑ 3% from Q3</div>
    </div>
  </div>
  
  <div class="footer">
    <div></div>
    <div class="nav">
      <button class="btn prev">←</button>
      <button class="btn next">→</button>
    </div>
    <div class="slide-number">Slide 2 of 8</div>
  </div>
</section>
```

#### Slide 3-7: Content slides (Objectives, Achievements, Challenges, Team, Roadmap)

#### Slide 8: Closing
```html
<section class="slide">
  <div class="brandbar">
    <div class="brand">
      <div class="logo">
        <img src="https://techcorp.com/logo.png" alt="TechCorp">
      </div>
      <div class="kicker">Closing</div>
    </div>
  </div>
  
  <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center;">
    <div class="quote-card">
      <div class="quote-text">"Q4 was our strongest quarter yet."</div>
      <div class="quote-subtext">Thank you to our incredible team and customers</div>
      <div class="glowline" style="margin: 32px auto; max-width: 60%;"></div>
      <div class="quote-subtext" style="font-size: 20px; margin-top: 24px;">
        Looking forward to an even better 2025
      </div>
    </div>
  </div>
  
  <div class="footer">
    <div></div>
    <div class="nav">
      <button class="btn prev">←</button>
      <button class="btn next">→</button>
    </div>
    <div class="slide-number">Slide 8 of 8</div>
  </div>
</section>
```

### Response
```json
{
  "success": true,
  "message": "Presentation generated successfully",
  "data": {
    "slide_count": 8,
    "topic": "Q4 2024 Business Review",
    "brand": "TechCorp",
    "generated_at": "2024-10-13T14:30:00.000Z",
    "slides": [
      { "number": 1, "title": "Q4 2024 Business Review", "type": "cover" },
      { "number": 2, "title": "Q4 Performance", "type": "content" },
      { "number": 3, "title": "Key Objectives", "type": "content" },
      { "number": 4, "title": "Major Achievements", "type": "content" },
      { "number": 5, "title": "Challenges & Learnings", "type": "content" },
      { "number": 6, "title": "Team Highlights", "type": "content" },
      { "number": 7, "title": "2025 Roadmap", "type": "content" },
      { "number": 8, "title": "Thank You", "type": "closing" }
    ]
  }
}
```

---

## 🚀 Example 2: Startup Pitch Deck

### Request
```javascript
// Using Node.js
const axios = require('axios');

const response = await axios.post('https://your-n8n.com/webhook/generate-slides', {
  topic: 'Seed Funding Pitch - AI SaaS Platform',
  brand_name: 'StartupXYZ',
  brand_logo: 'https://startupxyz.com/logo.svg',
  slide_count: 12,
  user_email: 'founder@startupxyz.com',
  google_drive_folder_id: '1a2b3c4d5e6f'
});

console.log(response.data);
```

### Expected Slides

1. **Cover**: Company name, tagline, founder info
2. **Problem**: Market pain points, statistics
3. **Solution**: Product overview, key features
4. **Market Opportunity**: TAM, SAM, SOM breakdown
5. **Product Demo**: Screenshots, user flow
6. **Business Model**: Revenue streams, pricing
7. **Traction**: User growth, revenue, partnerships
8. **Competition**: Competitive landscape, differentiation
9. **Go-to-Market**: Marketing strategy, channels
10. **Team**: Founders, advisors, key hires
11. **Financials**: Projections, burn rate, runway
12. **Ask**: Funding amount, use of funds, milestones

### Sample Slide: Problem Statement
```html
<section class="slide">
  <div class="brandbar">
    <div class="brand">
      <div class="logo">
        <img src="https://startupxyz.com/logo.svg" alt="StartupXYZ">
      </div>
      <div class="kicker">The Problem</div>
    </div>
  </div>
  
  <h1>Businesses struggle with <span class="accent">AI adoption</span></h1>
  <div class="subtitle">Despite AI's potential, 73% of companies fail to implement it effectively</div>
  <div class="glowline"></div>
  
  <div class="grid cols-3">
    <div class="card">
      <div class="strength-icon">⚠️</div>
      <div class="h3">Complexity</div>
      <div class="muted">AI tools require specialized knowledge and technical expertise</div>
    </div>
    <div class="card">
      <div class="strength-icon">💰</div>
      <div class="h3">High Costs</div>
      <div class="muted">Building custom AI solutions costs $100K-$500K+ per project</div>
    </div>
    <div class="card">
      <div class="strength-icon">⏱️</div>
      <div class="h3">Long Timelines</div>
      <div class="muted">Traditional AI projects take 6-12 months to deploy</div>
    </div>
  </div>
  
  <div class="card" style="margin-top: 24px; text-align: center; padding: 28px;">
    <div class="h2" style="color: var(--text-primary);">
      "We need a faster, simpler way to leverage AI"
    </div>
    <div class="muted" style="margin-top: 12px;">— CTO, Fortune 500 Company</div>
  </div>
  
  <div class="footer">
    <div></div>
    <div class="nav">
      <button class="btn prev">←</button>
      <button class="btn next">→</button>
    </div>
    <div class="slide-number">Slide 2 of 12</div>
  </div>
</section>
```

---

## 🎓 Example 3: Training Workshop

### Request
```python
# Using Python
import requests

payload = {
    "topic": "AI Enablement Workshop",
    "brand_name": "Solutions+",
    "brand_logo": "https://solutionsplus.com/logo.png",
    "slide_count": 15,
    "user_email": "training@solutionsplus.com"
}

response = requests.post(
    'https://your-n8n.com/webhook/generate-slides',
    json=payload
)

print(response.json())
```

### Expected Slides

1. **Cover**: Workshop title, date, facilitator
2. **Agenda**: Session outline, timing
3. **Learning Objectives**: What participants will learn
4. **Introduction to AI**: Basics, terminology
5. **AI Use Cases**: Real-world examples
6. **Hands-On Exercise 1**: Interactive activity
7. **AI Tools Overview**: Platform comparison
8. **Hands-On Exercise 2**: Build a simple workflow
9. **Best Practices**: Tips, pitfalls to avoid
10. **Case Studies**: Success stories
11. **Implementation Roadmap**: Step-by-step guide
12. **Q&A**: Common questions
13. **Resources**: Links, documentation
14. **Next Steps**: Action items
15. **Thank You**: Contact info, feedback form

### Sample Slide: Hands-On Exercise
```html
<section class="slide">
  <div class="brandbar">
    <div class="brand">
      <div class="logo">
        <img src="https://solutionsplus.com/logo.png" alt="Solutions+">
      </div>
      <div class="kicker">Hands-On Exercise</div>
    </div>
  </div>
  
  <h1>Build Your First <span class="accent">AI Workflow</span></h1>
  <div class="subtitle">Let's create a simple document classification system</div>
  <div class="glowline"></div>
  
  <div class="grid cols-2">
    <div class="card">
      <div class="kicker">Step 1</div>
      <div class="h3">Set Up Trigger</div>
      <ul class="muted">
        <li>Create webhook trigger</li>
        <li>Configure to accept file uploads</li>
        <li>Test with sample document</li>
      </ul>
    </div>
    <div class="card">
      <div class="kicker">Step 2</div>
      <div class="h3">Add AI Node</div>
      <ul class="muted">
        <li>Connect OpenAI node</li>
        <li>Write classification prompt</li>
        <li>Define output categories</li>
      </ul>
    </div>
    <div class="card">
      <div class="kicker">Step 3</div>
      <div class="h3">Process Results</div>
      <ul class="muted">
        <li>Parse AI response</li>
        <li>Add conditional logic</li>
        <li>Route to appropriate action</li>
      </ul>
    </div>
    <div class="card">
      <div class="kicker">Step 4</div>
      <div class="h3">Test & Deploy</div>
      <ul class="muted">
        <li>Test with multiple documents</li>
        <li>Validate accuracy</li>
        <li>Activate workflow</li>
      </ul>
    </div>
  </div>
  
  <div class="card" style="margin-top: 24px; background: rgba(170, 115, 253, 0.1); border-color: rgba(170, 115, 253, 0.3);">
    <div class="h3">⏱️ Time Allocation: 20 minutes</div>
    <div class="muted">Work in pairs. Raise your hand if you need help!</div>
  </div>
  
  <div class="footer">
    <div></div>
    <div class="nav">
      <button class="btn prev">←</button>
      <button class="btn next">→</button>
    </div>
    <div class="slide-number">Slide 6 of 15</div>
  </div>
</section>
```

---

## 🎨 Example 4: Product Launch

### Request with Custom Design Guideline
```bash
curl -X POST https://your-n8n.com/webhook/generate-slides \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "Introducing ProductX - The Future of Work",
    "brand_name": "InnovateLabs",
    "brand_logo": "https://innovatelabs.com/logo.png",
    "slide_count": 10,
    "design_guideline_url": "https://innovatelabs.com/brand-guidelines.html",
    "user_email": "marketing@innovatelabs.com"
  }'
```

### Expected Slides

1. **Hero**: Product name, tagline, launch date
2. **The Vision**: Why we built this
3. **Key Features**: Top 5 capabilities
4. **Live Demo**: Product walkthrough
5. **Customer Stories**: Early adopter testimonials
6. **Pricing**: Plans, comparison table
7. **Launch Timeline**: Availability, roadmap
8. **Press & Media**: Coverage, quotes
9. **Get Started**: CTA, sign-up link
10. **Thank You**: Contact, social media

### Sample Slide: Key Features
```html
<section class="slide">
  <div class="brandbar">
    <div class="brand">
      <div class="logo">
        <img src="https://innovatelabs.com/logo.png" alt="InnovateLabs">
      </div>
      <div class="kicker">Key Features</div>
    </div>
  </div>
  
  <h1>Built for <span class="accent">modern teams</span></h1>
  <div class="glowline"></div>
  
  <div class="grid cols-2" style="gap: 28px;">
    <div class="platform-card">
      <div class="platform-logo" style="background: linear-gradient(135deg, #AA73FD 0%, #821BF3 100%);">
        <span style="font-size: 32px;">🚀</span>
      </div>
      <div class="platform-content">
        <div class="platform-name">Lightning Fast</div>
        <div class="platform-desc">10x faster than traditional tools. Get work done in seconds, not hours.</div>
      </div>
    </div>
    
    <div class="platform-card">
      <div class="platform-logo" style="background: linear-gradient(135deg, #AA73FD 0%, #821BF3 100%);">
        <span style="font-size: 32px;">🤖</span>
      </div>
      <div class="platform-content">
        <div class="platform-name">AI-Powered</div>
        <div class="platform-desc">Smart automation that learns from your workflow and adapts to your needs.</div>
      </div>
    </div>
    
    <div class="platform-card">
      <div class="platform-logo" style="background: linear-gradient(135deg, #AA73FD 0%, #821BF3 100%);">
        <span style="font-size: 32px;">🔒</span>
      </div>
      <div class="platform-content">
        <div class="platform-name">Enterprise Security</div>
        <div class="platform-desc">SOC 2 compliant, end-to-end encryption, and on-premise deployment options.</div>
      </div>
    </div>
    
    <div class="platform-card">
      <div class="platform-logo" style="background: linear-gradient(135deg, #AA73FD 0%, #821BF3 100%);">
        <span style="font-size: 32px;">🌐</span>
      </div>
      <div class="platform-content">
        <div class="platform-name">Global Collaboration</div>
        <div class="platform-desc">Real-time sync across 50+ countries. Work together, anywhere.</div>
      </div>
    </div>
  </div>
  
  <div class="footer">
    <div></div>
    <div class="nav">
      <button class="btn prev">←</button>
      <button class="btn next">→</button>
    </div>
    <div class="slide-number">Slide 3 of 10</div>
  </div>
</section>
```

---

## 🔄 Example 5: Batch Generation

### Generate Multiple Presentations
```javascript
// Node.js script to generate multiple presentations
const presentations = [
  {
    topic: 'Sales Kickoff 2025',
    brand_name: 'SalesCorp',
    slide_count: 8
  },
  {
    topic: 'Product Roadmap Q1',
    brand_name: 'ProductTeam',
    slide_count: 6
  },
  {
    topic: 'Customer Success Review',
    brand_name: 'CS Team',
    slide_count: 10
  }
];

async function generateAll() {
  for (const pres of presentations) {
    console.log(`Generating: ${pres.topic}...`);
    
    const response = await fetch('https://your-n8n.com/webhook/generate-slides', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pres)
    });
    
    const result = await response.json();
    console.log(`✅ Generated ${result.data.slide_count} slides for ${pres.topic}`);
    
    // Wait 5 seconds between requests
    await new Promise(resolve => setTimeout(resolve, 5000));
  }
}

generateAll();
```

---

## 📊 Example 6: Real-Time Progress Tracking

### Webhook with Progress Updates
```javascript
// Set up WebSocket or polling to track progress
const EventSource = require('eventsource');

// Assuming you've added a progress webhook to the workflow
const eventSource = new EventSource('https://your-n8n.com/webhook/slide-progress');

eventSource.onmessage = (event) => {
  const data = JSON.parse(event.data);
  
  console.log(`Progress: ${data.progress}%`);
  console.log(`Current Slide: ${data.slide_number}/${data.total_slides}`);
  
  if (data.progress === 100) {
    console.log('✅ Presentation complete!');
    eventSource.close();
  }
};

// Trigger generation
fetch('https://your-n8n.com/webhook/generate-slides', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    topic: 'My Presentation',
    slide_count: 10
  })
});
```

---

## 🌍 Example 7: Multi-Language Support

### Generate Arabic Presentation
```bash
curl -X POST https://your-n8n.com/webhook/generate-slides \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "استراتيجية الذكاء الاصطناعي",
    "brand_name": "شركة التكنولوجيا",
    "slide_count": 8,
    "language": "ar",
    "text_direction": "rtl"
  }'
```

**Note:** Requires workflow modification to support RTL and language-specific prompts.

---

## 🎯 Best Practices

### 1. Optimal Slide Count
- **Short Pitch**: 5-8 slides
- **Standard Presentation**: 10-15 slides
- **Workshop/Training**: 15-25 slides
- **Detailed Review**: 20-30 slides

### 2. Topic Formatting
- ✅ **Good**: "Q4 2024 Business Review"
- ✅ **Good**: "Introducing ProductX - The Future of Work"
- ❌ **Bad**: "presentation"
- ❌ **Bad**: "slides about stuff"

### 3. Brand Assets
- Use high-resolution logos (PNG/SVG)
- Ensure logos have transparent backgrounds
- Host logos on reliable CDN

### 4. Error Handling
```javascript
try {
  const response = await fetch(webhookUrl, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  
  const result = await response.json();
  
  if (!result.success) {
    console.error('Generation failed:', result.message);
  }
} catch (error) {
  console.error('Request failed:', error.message);
  // Implement retry logic
}
```

---

## 📈 Performance Tips

1. **Reduce Slide Count**: Fewer slides = faster generation
2. **Increase Wait Time**: Avoid rate limiting (500ms → 1000ms)
3. **Use Caching**: Store design guideline locally
4. **Batch Requests**: Space out multiple generations
5. **Monitor Costs**: Track OpenAI API usage

---

## 🎉 Success Stories

### Case Study 1: TechCorp
- **Challenge**: Needed 50 sales presentations per month
- **Solution**: Automated with n8n workflow
- **Result**: 90% time savings, consistent branding

### Case Study 2: StartupXYZ
- **Challenge**: Pitch deck needed for investor meetings
- **Solution**: Generated 12-slide deck in 2 minutes
- **Result**: Raised $2M seed round

### Case Study 3: Solutions+
- **Challenge**: Training materials for 200+ employees
- **Solution**: Created 15 workshop presentations
- **Result**: 95% employee satisfaction, 40% faster onboarding

---

**Need help?** Check [N8N_WORKFLOW_GUIDE.md](N8N_WORKFLOW_GUIDE.md) for detailed documentation.




