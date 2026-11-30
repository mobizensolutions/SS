# Stratium Innovative India - Recruitment Consultancy Website

A clean, modern, multi-page static website for **Stratium Innovative India**, a premier job recruitment and talent acquisition consultancy based in Bangalore, Karnataka, India.

---

## 🌟 Key Features & Requirements Included

1. **Header & Branding**:
   - Company Logo symbol and full name **Stratium Innovative India**
   - Clean top contact bar with Bangalore address, phone, email, and fraud alert pill
   - Complete navigation menu with active page states and mobile hamburger toggle
   - Primary CTA: "Submit Resume"

2. **Zero-Fee Candidate Placement & Fraud Disclaimer**:
   - Prominently featured on the Home page, Footer, and a dedicated **`disclaimer.html`** page.
   - Highlights that Stratium Innovative India provides **100% free placement** for candidates with **zero charges**.
   - Instructions and contact details to report any impersonator demanding money for interviews or placements.

3. **All Required Pages (Fully Interlinked)**:
   - **`index.html` (Home)**: Hero section, quick dropdown of open positions with jump links, short About Us with hyperlink, short Services with hyperlink, short Industries with hyperlink, Spotlight positions, proof counters, and social proof.
   - **`about.html` (About Us)**: Company story, Bangalore tech ecosystem context, vision, mission, candidate-first values, and leadership profiles.
   - **`services.html` (Services)**:
     - Free Job Placements (for job seekers)
     - Recruitment for Clients (permanent, lateral, executive search)
     - Bulk Recruitments (campus hiring, high-volume ramps, ODC setups)
     - 5-step systematic recruitment methodology
   - **`industries.html` (Industries Served)**:
     - Information Technology & Software
     - ITES, BPO & Shared Services
     - BFSI & FinTech
     - Healthcare, Pharma & Lifesciences
     - E-Commerce, Retail & FMCG
     - Manufacturing, Automotive & Core Engineering
     - EdTech & Higher Education
     - Logistics, Warehousing & Supply Chain
   - **`clients.html` (Clients & Testimonials)**:
     - Client partner showcase
     - Corporate employer reviews
     - Candidate success stories (all placed with zero fees)
   - **`jobs.html` (Open Positions & Careers)**:
     - Interactive department filter buttons
     - Spotlight priority roles
     - Current open positions with job details & apply links
     - Track record of recently hired/filled positions
   - **`resources.html` (Blog & Free Downloads)**:
     - Free ATS Resume Template (DOCX)
     - Executive Cover Letter Template
     - Bangalore Tech Interview Preparation Checklist (PDF)
     - Resignation Letter & Transition Draft
     - Fresher & Campus Resume Format
     - Take-Home CTC Calculation Worksheet
     - Educational recruitment blog articles
   - **`contact.html` (Contact Us)**:
     - Bangalore Koramangala office address, phone, email, working hours
     - Candidate Resume Submission Form (with file upload & anti-fraud checkbox)
     - Corporate Client Hiring Inquiry Form
     - Responsive Google Map embed centered on Bangalore
     - Direct WhatsApp contact card
   - **`disclaimer.html` (Anti-Fraud & Zero-Fee Notice)**:
     - Comprehensive candidate protection charter
     - Red flags of job scams
     - Step-by-step reporting instructions (official compliance email + Cyber Crime Helpline 1930)
   - **`sitemap.html` (Site Map)**:
     - Complete visual index of all pages, sections, downloads, and contact touchpoints.

4. **Floating WhatsApp Chat Widget**:
   - Present on all pages with pre-filled greeting message.

---

## 📁 Project Structure

```
stratium-innovative-india/
├── assets/                  # Images and static assets
├── css/
│   └── style.css            # Responsive modern CSS with design tokens
├── js/
│   └── main.js              # Mobile navigation, job dropdown redirection, forms, toast notifications
├── index.html               # Home page
├── about.html               # About Us
├── services.html            # Services (Free Placements, Client Hiring, Bulk Staffing)
├── industries.html          # Major general industries served
├── clients.html             # Clients & Client/Candidate Testimonials
├── jobs.html                # Current open positions, spotlight roles, hired track record
├── resources.html           # Blog, articles, free downloadable templates
├── contact.html             # Contact info, Bangalore map, resume & client forms
├── disclaimer.html          # Zero-fee candidate disclaimer & fraud reporting
├── sitemap.html             # Complete HTML sitemap
└── README.md                # Documentation and hosting guide
```

---

## 🚀 How to Host for Free

This website is built with vanilla HTML5, CSS3, and JavaScript — **zero build tools, npm packages, or backend servers are required**. You can host it immediately on any free static hosting platform:

### Option 1: Netlify (Fastest - Drag & Drop)
1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Sign in or sign up for a free Netlify account.
3. Drag and drop the `stratium-innovative-india` folder directly into the browser upload box.
4. Netlify will deploy it in seconds and give you a free live URL (e.g. `https://stratium-innovative.netlify.app`), with free SSL/HTTPS.
5. You can connect a custom domain (like `stratiuminnovative.com`) under Site Settings.

### Option 2: GitHub Pages
1. Create a free repository on [GitHub](https://github.com/) named `stratium-innovative-india`.
2. Push or upload all files from this directory to the repository's `main` branch.
3. Go to **Settings** > **Pages** in your repository.
4. Under **Branch**, select `main` and `/ (root)`, then click **Save**.
5. Your website will be live at `https://<your-username>.github.io/stratium-innovative-india/`.

### Option 3: Vercel
1. Go to [Vercel](https://vercel.com/) and sign in.
2. Click **Add New Project** > Import your GitHub repository or drag & drop the folder via the Vercel CLI (`npx vercel`).
3. Set Framework Preset to **Other** (Static HTML) and click **Deploy**.

### Option 4: Cloudflare Pages
1. Sign in to [Cloudflare Dashboard](https://dash.cloudflare.com/) and go to **Workers & Pages**.
2. Select **Upload Assets**, name your project, and upload this folder.

---

## ✏️ How to Customize Dummy Content

All files contain clean, well-commented HTML. To customize:
1. **Company Phone & Email**: Search and replace `+91 80 4123 4567` and `careers@stratiuminnovative.com` with your real contact numbers and domains.
2. **Office Address**: The dummy address is set to *4th Floor, Innov8 Towers, 80 Feet Road, 4th Block, Koramangala, Bengaluru, Karnataka 560034*. You can change this in `contact.html`, `index.html`, and `about.html`.
3. **WhatsApp Number**: In all HTML files, update `https://wa.me/919876543210` with your active WhatsApp Business phone number.
4. **Job Openings**: Edit or append job cards in `jobs.html` and update the dropdown options in `index.html`.
