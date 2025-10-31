# n8n Dynamic Slide Builder - Complete Guide

## 🎯 Overview

This n8n workflow generates beautiful, Apple-inspired HTML presentations dynamically from user input. It uses AI (GPT-4o) to create slides one by one, following a design baseline with glassmorphism effects, gradient accents, and smooth animations.

---

## 🏗️ Architecture

### Workflow Flow
```
1. Webhook Trigger (User Request)
   ↓
2. Fetch Design Guideline (HTTP Request)
   ↓
3. Parse Design System (Extract CSS tokens)
   ↓
4. Initialize Slide Loop
   ↓
5. [LOOP] Check More Slides?
   ├─ YES → AI Generate Slide → Store Slide → Wait → Loop Back
   └─ NO → Merge All Slides → Write to File → Respond
```

### Key Features
- ✅ **Polling Logic**: Generates slides iteratively, one at a time
- ✅ **Design Baseline**: Reads existing HTML template to extract design system
- ✅ **AI Freedom**: Agent can improve design while staying consistent
- ✅ **Glassmorphism**: Translucent panels, soft shadows, gradient borders, 40px blur
- ✅ **Self-Contained Output**: Single HTML file with inline CSS/JS
- ✅ **Navigation**: Keyboard arrows, click navigation, smooth transitions
- ✅ **Extensible**: Optional Google Drive upload, email delivery

---

## 📦 Installation

### 1. Import Workflow into n8n

**Option A: Via n8n UI**
1. Open your n8n instance
2. Click **Workflows** → **Import from File**
3. Select `n8n-dynamic-slide-builder.json`
4. Click **Import**

**Option B: Via n8n CLI**
```bash
n8n import:workflow --input=n8n-dynamic-slide-builder.json
```

### 2. Configure Credentials

#### OpenAI API Key (Required)
1. Go to **Settings** → **Credentials** → **Add Credential**
2. Select **OpenAI API**
3. Enter your API key from https://platform.openai.com/api-keys
4. Link credential to the **"AI Generate Slide"** node

#### Google Drive (Optional)
1. Enable **Google Drive API** in Google Cloud Console
2. Create OAuth2 credentials
3. Add credential in n8n: **Settings** → **Credentials** → **Google Drive OAuth2 API**
4. Enable the **"Upload to Google Drive"** node (currently disabled)

#### Email SMTP (Optional)
1. Configure SMTP settings in n8n: **Settings** → **Credentials** → **SMTP**
2. Enable the **"Email Presentation"** node (currently disabled)

### 3. Activate Workflow
1. Open the imported workflow
2. Click **Activate** toggle in top-right
3. Note the webhook URL (e.g., `https://your-n8n.com/webhook/generate-slides`)

---

## 🚀 Usage

### API Request Format

**Endpoint:** `POST https://your-n8n-instance.com/webhook/generate-slides`

**Headers:**
```json
{
  "Content-Type": "application/json"
}
```

**Body (JSON):**
```json
{
  "topic": "AI Enablement Strategy",
  "brand_name": "Solutions+",
  "brand_logo": "https://example.com/logo.png",
  "slide_count": 5,
  "design_guideline_url": "https://raw.githubusercontent.com/your-repo/slides.html",
  "user_email": "user@example.com",
  "google_drive_folder_id": "1a2b3c4d5e6f"
}
```

### Request Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `topic` | string | No | "Presentation" | Main topic/title of the presentation |
| `brand_name` | string | No | "Company" | Brand name to display in header |
| `brand_logo` | string | No | "" | URL to brand logo image |
| `slide_count` | number | No | 5 | Number of slides to generate |
| `design_guideline_url` | string | No | (embedded) | URL to baseline HTML template |
| `user_email` | string | No | "" | Email address for delivery (if enabled) |
| `google_drive_folder_id` | string | No | "root" | Google Drive folder ID (if enabled) |

### Example cURL Request

```bash
curl -X POST https://your-n8n.com/webhook/generate-slides \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "Q4 Product Roadmap",
    "brand_name": "TechCorp",
    "brand_logo": "https://example.com/techcorp-logo.png",
    "slide_count": 8,
    "user_email": "ceo@techcorp.com"
  }'
```

### Example Response

```json
{
  "success": true,
  "message": "Presentation generated successfully",
  "data": {
    "slide_count": 8,
    "topic": "Q4 Product Roadmap",
    "brand": "TechCorp",
    "generated_at": "2024-10-13T14:30:00.000Z",
    "slides": [
      {
        "number": 1,
        "title": "Q4 Product Roadmap",
        "type": "cover"
      },
      {
        "number": 2,
        "title": "Key Objectives",
        "type": "content"
      }
    ],
    "html_preview": "<!DOCTYPE html>\n<html lang=\"en\">..."
  }
}
```

---

## 🎨 Design System

The workflow extracts and applies the following design tokens from the baseline:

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
- **Font Family**: Inter, SF Pro Display, Helvetica Neue
- **H1**: 40px–72px (responsive clamp)
- **H2**: 18px–32px
- **H3**: 15px–22px
- **Body**: 13px–18px

### Effects
- **Backdrop Filter**: `blur(40px) saturate(180%)`
- **Border Radius**: 32px (slides), 24px (cards)
- **Shadow**: `0 12px 40px rgba(0, 0, 0, 0.08)`
- **Transition**: Cubic-bezier easing (0.25, 0.46, 0.45, 0.94)

### Layout
- **Slide Padding**: 60px 80px 80px
- **Grid Gap**: 20px
- **Card Padding**: 24px 22px

---

## 🧠 AI Prompt Engineering

The workflow uses a structured prompt to guide GPT-4o:

### Prompt Structure
1. **Design Guideline Injection**: Full design system JSON
2. **User Context**: Topic, brand, slide count
3. **Slide Type Logic**: Cover → Content → Closing
4. **Constraints**: Glassmorphism, color palette, typography
5. **Output Format**: Strict JSON schema

### Slide Types
- **Cover**: Hero message, large title, brand logo
- **Content**: Objectives, features, data, comparisons
- **Closing**: CTA, summary, contact info

### AI Temperature
- **0.7**: Balanced creativity and consistency

---

## 🔧 Customization

### 1. Modify Design Baseline

Edit the **"Parse Design System"** node to change:
- Color palette
- Font families
- Border radius
- Shadow intensity
- Animation timing

### 2. Change AI Model

In the **"AI Generate Slide"** node:
```json
{
  "model": "gpt-4o",  // Change to "gpt-4", "gpt-3.5-turbo", etc.
  "temperature": 0.7,  // 0.0 = deterministic, 1.0 = creative
  "maxTokens": 2000
}
```

### 3. Add Custom Slide Types

Extend the prompt in **"AI Generate Slide"** with:
- Timeline slides
- Comparison tables
- Image galleries
- Video embeds
- Interactive charts

### 4. Enable Output Channels

**Google Drive Upload:**
1. Enable the **"Upload to Google Drive"** node
2. Configure Google Drive credentials
3. Set `google_drive_folder_id` in request

**Email Delivery:**
1. Enable the **"Email Presentation"** node
2. Configure SMTP credentials
3. Set `user_email` in request

### 5. Add Webhooks for Progress

Insert a **Webhook** node after **"Store Slide in Array"** to send real-time updates:
```javascript
// In Code node
return {
  json: {
    event: 'slide_generated',
    slide_number: $json.current_slide_number,
    total_slides: $json.slide_count,
    progress: Math.round(($json.current_slide_number / $json.slide_count) * 100)
  }
};
```

---

## 📊 Performance & Costs

### Execution Time
- **Per Slide**: ~3-5 seconds (AI generation + wait)
- **5 Slides**: ~20-30 seconds
- **10 Slides**: ~40-60 seconds

### OpenAI Costs (GPT-4o)
- **Input**: ~$0.005 per slide (design guideline + prompt)
- **Output**: ~$0.015 per slide (HTML generation)
- **Total**: ~$0.02 per slide
- **10-Slide Deck**: ~$0.20

### Rate Limiting
- **Wait Node**: 500ms between slides
- **OpenAI Limit**: 500 requests/min (default)

---

## 🐛 Troubleshooting

### Issue: "Design guideline URL not found"
**Solution:** Ensure `design_guideline_url` points to a valid HTML file. Default uses embedded styles.

### Issue: "AI returns invalid JSON"
**Solution:** The **"Store Slide in Array"** node has fallback logic. Check AI model temperature (lower = more consistent).

### Issue: "Slides not merging correctly"
**Solution:** Verify each slide has `<section class="slide">` wrapper. Check **"Merge All Slides"** node logs.

### Issue: "Navigation not working"
**Solution:** Ensure JavaScript is enabled in browser. Check console for errors.

### Issue: "Rate limit exceeded"
**Solution:** Increase wait time in **"Wait (Rate Limiting)"** node (e.g., 1000ms).

---

## 🔐 Security Best Practices

1. **API Key Protection**: Store OpenAI key in n8n credentials, never in code
2. **Webhook Authentication**: Add basic auth to webhook trigger
3. **Input Validation**: Sanitize user input in **"Parse Design System"** node
4. **CORS Headers**: Configure in n8n settings for web requests
5. **Rate Limiting**: Implement per-user quotas in webhook trigger

---

## 🚀 Advanced Use Cases

### 1. Multi-Language Support
Add language parameter and translate prompts:
```json
{
  "language": "ar",  // Arabic
  "topic": "استراتيجية الذكاء الاصطناعي"
}
```

### 2. Template Library
Store multiple design baselines and select via parameter:
```json
{
  "template": "corporate",  // or "startup", "academic", "creative"
}
```

### 3. Real-Time Collaboration
Integrate with WebSocket node for live preview:
```javascript
// Emit slide updates to connected clients
emit('slide_update', {
  slide_number: $json.current_slide_number,
  html: $json.last_slide_generated.slide_html
});
```

### 4. A/B Testing
Generate multiple versions with different prompts:
```json
{
  "variants": ["formal", "casual", "technical"]
}
```

### 5. Analytics Integration
Track slide views with embedded analytics:
```html
<!-- In merged HTML -->
<script>
  gtag('event', 'slide_view', {
    'slide_number': index + 1,
    'presentation_id': '{{ $json.generated_at }}'
  });
</script>
```

---

## 📚 API Reference

### Webhook Endpoint

**URL:** `POST /webhook/generate-slides`

**Request Body Schema:**
```typescript
interface SlideRequest {
  topic?: string;
  brand_name?: string;
  brand_logo?: string;
  slide_count?: number;
  design_guideline_url?: string;
  user_email?: string;
  google_drive_folder_id?: string;
}
```

**Response Schema:**
```typescript
interface SlideResponse {
  success: boolean;
  message: string;
  data: {
    slide_count: number;
    topic: string;
    brand: string;
    generated_at: string;
    slides: Array<{
      number: number;
      title: string;
      type: 'cover' | 'content' | 'closing';
    }>;
    html_preview: string;
  };
}
```

---

## 🤝 Contributing

### Workflow Improvements
1. Fork the workflow in n8n
2. Make changes in a test environment
3. Export updated JSON
4. Submit pull request with changelog

### Design Enhancements
1. Edit baseline `slides.html`
2. Test with workflow
3. Update design tokens in **"Parse Design System"** node

---

## 📄 License

MIT License - Free to use, modify, and distribute.

---

## 🆘 Support

- **n8n Community**: https://community.n8n.io/
- **OpenAI API Docs**: https://platform.openai.com/docs
- **GitHub Issues**: [Your repo URL]

---

## 🎉 Credits

Built with:
- **n8n**: Workflow automation platform
- **OpenAI GPT-4o**: AI slide generation
- **Apple Design Language**: Glassmorphism inspiration
- **Inter Font**: Typography by Rasmus Andersson

---

**Generated:** October 13, 2024  
**Version:** 1.0.0  
**Author:** AI Automation Team




