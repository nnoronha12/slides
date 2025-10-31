# 🎨 n8n Dynamic Slide Builder

> **AI-powered presentation generator** that creates beautiful, Apple-inspired HTML slides from simple text prompts using n8n workflow automation.

[![n8n](https://img.shields.io/badge/n8n-Workflow-FF6D5A?logo=n8n)](https://n8n.io)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o-412991?logo=openai)](https://openai.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🌟 Features

- ✨ **AI-Powered Generation**: Uses GPT-4o to create slides based on your topic
- 🎨 **Apple Design Language**: Glassmorphism, translucent panels, gradient accents
- 🔄 **Polling Architecture**: Generates slides iteratively for better control
- 📐 **Design Baseline**: Reads existing templates to maintain consistency
- 🚀 **Self-Contained Output**: Single HTML file with inline CSS/JS
- ⌨️ **Keyboard Navigation**: Arrow keys, smooth transitions, autoplay support
- 🔌 **Extensible**: Optional Google Drive upload, email delivery, webhooks
- 🎯 **Production-Ready**: Error handling, rate limiting, fallback logic

---

## 📸 Demo

### Input
```json
{
  "topic": "AI Enablement Strategy",
  "brand_name": "Solutions+",
  "slide_count": 10
}
```

### Output
Beautiful HTML presentation with:
- Cover slide with hero message
- Content slides (objectives, features, partnerships)
- Closing slide with CTA
- Smooth animations and transitions
- Responsive design

---

## 🚀 Quick Start

### 1. Prerequisites

- **n8n instance** (self-hosted or cloud)
- **OpenAI API key** (GPT-4o access)
- **Node.js 14+** or **Python 3.7+** (for testing)

### 2. Installation

#### Step 1: Import Workflow

**Option A: Via n8n UI**
```bash
# 1. Open n8n
# 2. Go to Workflows → Import from File
# 3. Select n8n-dynamic-slide-builder.json
# 4. Click Import
```

**Option B: Via n8n CLI**
```bash
n8n import:workflow --input=n8n-dynamic-slide-builder.json
```

#### Step 2: Configure Credentials

1. **OpenAI API Key** (Required)
   - Go to **Settings** → **Credentials** → **Add Credential**
   - Select **OpenAI API**
   - Enter your API key from https://platform.openai.com/api-keys
   - Link to **"AI Generate Slide"** node

2. **Google Drive** (Optional)
   - Enable **Google Drive API** in Google Cloud Console
   - Create OAuth2 credentials
   - Add in n8n: **Settings** → **Credentials** → **Google Drive OAuth2 API**

3. **Email SMTP** (Optional)
   - Configure SMTP settings in n8n
   - Link to **"Email Presentation"** node

#### Step 3: Activate Workflow

1. Open the imported workflow
2. Click **Activate** toggle (top-right)
3. Copy webhook URL (e.g., `https://your-n8n.com/webhook/generate-slides`)

### 3. Test It

**Using cURL:**
```bash
curl -X POST https://your-n8n.com/webhook/generate-slides \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "Q4 Business Review",
    "brand_name": "TechCorp",
    "slide_count": 6
  }'
```

**Using Node.js:**
```bash
node test-workflow.js --interactive
```

**Using Python:**
```bash
python test-workflow.py --interactive
```

---

## 📚 Documentation

### API Reference

**Endpoint:** `POST /webhook/generate-slides`

**Request Body:**
```json
{
  "topic": "Presentation Title",
  "brand_name": "Company Name",
  "brand_logo": "https://example.com/logo.png",
  "slide_count": 8,
  "design_guideline_url": "https://example.com/baseline.html",
  "user_email": "user@example.com",
  "google_drive_folder_id": "folder-id"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Presentation generated successfully",
  "data": {
    "slide_count": 8,
    "topic": "Presentation Title",
    "brand": "Company Name",
    "generated_at": "2024-10-13T14:30:00.000Z",
    "slides": [
      {
        "number": 1,
        "title": "Cover Slide",
        "type": "cover"
      }
    ],
    "html_preview": "<!DOCTYPE html>..."
  }
}
```

### Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `topic` | string | No | "Presentation" | Main topic/title |
| `brand_name` | string | No | "Company" | Brand name in header |
| `brand_logo` | string | No | "" | URL to logo image |
| `slide_count` | number | No | 5 | Number of slides |
| `design_guideline_url` | string | No | (embedded) | Baseline template URL |
| `user_email` | string | No | "" | Email for delivery |
| `google_drive_folder_id` | string | No | "root" | Drive folder ID |

---

## 🎨 Design System

### Color Palette
```css
--brand-a: #AA73FD;        /* Light violet */
--brand-b: #821BF3;        /* Deep violet */
--text-primary: #1D1D1F;   /* Near black */
--text-secondary: #8E8E93; /* Gray */
--glass-bg: rgba(255,255,255,.15);
--glass-stroke: rgba(255,255,255,.25);
```

### Typography
- **Font**: Inter, SF Pro Display, Helvetica Neue
- **H1**: 40px–72px (responsive)
- **H2**: 18px–32px
- **Body**: 13px–18px

### Effects
- **Backdrop Filter**: `blur(40px) saturate(180%)`
- **Border Radius**: 32px (slides), 24px (cards)
- **Shadow**: `0 12px 40px rgba(0, 0, 0, 0.08)`
- **Transition**: Cubic-bezier easing

---

## 🔧 Workflow Architecture

### Node Flow
```
Webhook Trigger
    ↓
Get Design Guideline (HTTP Request)
    ↓
Parse Design System (Code)
    ↓
Initialize Slide Loop (Set)
    ↓
[LOOP] Check More Slides? (If)
    ├─ YES → AI Generate Slide (OpenAI)
    │         ↓
    │       Store Slide (Code)
    │         ↓
    │       Wait (Rate Limiting)
    │         ↓
    │       [Loop Back]
    │
    └─ NO → Merge All Slides (Code)
              ↓
            Write to File
              ↓
            Respond to Webhook
              ↓
            [Optional] Upload to Drive
            [Optional] Email User
```

### Key Nodes

1. **Webhook Trigger**: Receives user request
2. **Get Design Guideline**: Fetches baseline HTML template
3. **Parse Design System**: Extracts CSS tokens (colors, typography, effects)
4. **Initialize Slide Loop**: Sets up iteration variables
5. **Check More Slides?**: Loop condition (current_slide <= slide_count)
6. **AI Generate Slide**: GPT-4o generates one slide with design constraints
7. **Store Slide**: Appends slide HTML to array
8. **Wait**: Rate limiting (500ms between slides)
9. **Merge All Slides**: Concatenates all slides into final HTML
10. **Write to File**: Saves HTML to filesystem
11. **Respond to Webhook**: Returns JSON with metadata

---

## 🧪 Testing

### Run All Tests
```bash
# Node.js
node test-workflow.js

# Python
python test-workflow.py
```

### Run Specific Scenario
```bash
# Node.js
node test-workflow.js --scenario "Corporate Presentation"

# Python
python test-workflow.py --scenario "Corporate Presentation"
```

### Interactive Mode
```bash
# Node.js
node test-workflow.js --interactive

# Python
python test-workflow.py --interactive
```

### Custom Webhook URL
```bash
# Node.js
node test-workflow.js --url http://localhost:5678/webhook/generate-slides

# Python
python test-workflow.py --url http://localhost:5678/webhook/generate-slides
```

---

## 📊 Performance

### Execution Time
- **Per Slide**: ~3-5 seconds (AI + wait)
- **5 Slides**: ~20-30 seconds
- **10 Slides**: ~40-60 seconds

### OpenAI Costs (GPT-4o)
- **Per Slide**: ~$0.02
- **10-Slide Deck**: ~$0.20

### Rate Limiting
- **Wait Between Slides**: 500ms
- **OpenAI Limit**: 500 requests/min

---

## 🔐 Security

1. **API Key Protection**: Store OpenAI key in n8n credentials
2. **Webhook Authentication**: Add basic auth to trigger
3. **Input Validation**: Sanitize user input
4. **CORS Headers**: Configure in n8n settings
5. **Rate Limiting**: Per-user quotas

---

## 🎯 Use Cases

### 1. Corporate Presentations
```json
{
  "topic": "Q4 Business Review",
  "brand_name": "TechCorp",
  "slide_count": 10
}
```

### 2. Startup Pitch Decks
```json
{
  "topic": "Seed Funding Pitch",
  "brand_name": "StartupXYZ",
  "slide_count": 12
}
```

### 3. Product Launches
```json
{
  "topic": "New AI Product Launch",
  "brand_name": "InnovateLabs",
  "slide_count": 8
}
```

### 4. Training Workshops
```json
{
  "topic": "AI Enablement Workshop",
  "brand_name": "Solutions+",
  "slide_count": 15
}
```

---

## 🛠️ Customization

### Change AI Model
Edit **"AI Generate Slide"** node:
```json
{
  "model": "gpt-4o",  // or "gpt-4", "gpt-3.5-turbo"
  "temperature": 0.7,  // 0.0 = deterministic, 1.0 = creative
  "maxTokens": 2000
}
```

### Modify Design System
Edit **"Parse Design System"** node to change:
- Color palette
- Font families
- Border radius
- Shadow intensity
- Animation timing

### Add Custom Slide Types
Extend prompt in **"AI Generate Slide"** with:
- Timeline slides
- Comparison tables
- Image galleries
- Video embeds
- Interactive charts

### Enable Output Channels
- **Google Drive**: Enable node, configure credentials
- **Email**: Enable node, configure SMTP
- **Webhooks**: Add webhook node for real-time updates

---

## 🐛 Troubleshooting

### Issue: "Design guideline URL not found"
**Solution:** Ensure `design_guideline_url` points to valid HTML. Default uses embedded styles.

### Issue: "AI returns invalid JSON"
**Solution:** Check AI temperature (lower = more consistent). Fallback logic handles errors.

### Issue: "Slides not merging correctly"
**Solution:** Verify each slide has `<section class="slide">` wrapper.

### Issue: "Navigation not working"
**Solution:** Ensure JavaScript is enabled. Check browser console.

### Issue: "Rate limit exceeded"
**Solution:** Increase wait time in **"Wait (Rate Limiting)"** node.

---

## 📁 Project Structure

```
slidesss/
├── n8n-dynamic-slide-builder.json   # Main n8n workflow
├── N8N_WORKFLOW_GUIDE.md            # Detailed documentation
├── README.md                         # This file
├── test-workflow.js                  # Node.js test script
├── test-workflow.py                  # Python test script
├── slides.html                       # Design baseline template
├── vendor-evaluation.html            # Additional template
├── requirements.txt                  # Python dependencies
└── public/                           # Assets (logos, images)
    ├── appliedaico_logo.jpeg
    ├── beam-ai.png
    ├── n8n-logo.webp
    ├── solutions-plus.png
    └── ultrasafe_ai_logo.jpeg
```

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

---

## 📄 License

MIT License - Free to use, modify, and distribute.

---

## 🙏 Credits

Built with:
- **[n8n](https://n8n.io)**: Workflow automation platform
- **[OpenAI GPT-4o](https://openai.com)**: AI slide generation
- **[Apple Design Language](https://developer.apple.com/design/)**: Glassmorphism inspiration
- **[Inter Font](https://rsms.me/inter/)**: Typography by Rasmus Andersson

---

## 📞 Support

- **Documentation**: [N8N_WORKFLOW_GUIDE.md](N8N_WORKFLOW_GUIDE.md)
- **n8n Community**: https://community.n8n.io/
- **OpenAI Docs**: https://platform.openai.com/docs
- **Issues**: [GitHub Issues](https://github.com/your-repo/issues)

---

## 🎉 Examples

### Generated Presentations

1. **AI Enablement Strategy** (10 slides)
   - Cover, Objectives, Platform Options, Strengths/Weaknesses
   - Partnerships, Commercials, Landscape, Engagements
   - Roadmap, Closing

2. **Product Launch** (8 slides)
   - Hero slide, Problem statement, Solution overview
   - Features, Pricing, Competition, Demo, CTA

3. **Quarterly Review** (6 slides)
   - Cover, Highlights, Metrics, Challenges, Roadmap, Q&A

---

## 🚀 Roadmap

- [ ] Multi-language support (Arabic, Spanish, French)
- [ ] Template library (corporate, startup, academic, creative)
- [ ] Real-time collaboration (WebSocket integration)
- [ ] A/B testing (generate multiple variants)
- [ ] Analytics integration (track slide views)
- [ ] Custom animations (parallax, 3D transforms)
- [ ] Export to PDF/PPTX
- [ ] Voice narration (text-to-speech)

---

**Made with ❤️ by the AI Automation Team**

*Last Updated: October 13, 2024*




