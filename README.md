# Ambica Ladies Tailor – Official Website

A production-ready, fully responsive, accessible website built for **Ambica Ladies Tailor**, a bespoke ladies tailoring studio in Kandivali West, Mumbai.

> **"Colours stitched to fit you."**  
> Custom-stitched normal & fancy blouses, embroidery work, handwork, kurtis, fancy kurtis, and Punjabi suits crafted by an experienced master tailor.

---

## 🌟 Key Highlights & Features

- **Zero Frameworks & Zero Build Step**: 100% pure vanilla HTML5, CSS3, and JavaScript. Lightning fast load times.
- **Bright Indian Textile Aesthetic**: Crafted with rich Indian textile tones:
  - Magenta (`#D81B60`)
  - Royal Violet (`#5B2A86`)
  - Peacock Teal (`#00897B`)
  - Marigold Saffron (`#FFB300`)
  - Warm Coral (`#FF6F61`)
  - Soft Pink Canvas (`#FFF6FB`)
  - Rainbow embroidery stitch thread borders.
- **Dark Mode**: High-contrast, glowing night theme with instant toggle and persistent user preference.
- **100% Bilingual (English & Gujarati)**:
  - Instant site-wide language switching with natural, respectful Gujarati translations (`ગુજરાતી`).
  - Covers navigation, hero, design names, descriptions, measurement terms, step-by-step process, form placeholders, FAQs, testimonials, and shop contact details.
- **Interactive Designs Gallery & Lightbox**:
  - Filter across all 7 categories: *All Designs, Normal Blouse, Fancy Blouse, Embroidery Work, Handwork, Kurtis, Fancy Kurtis, Punjabi Suits*.
  - Full-screen lightbox with previous/next buttons, touch swipe on mobile, and keyboard navigation (`←`, `→`, `Esc`).
  - One-click **"Order This Design"** button that pre-populates the order form with the selected category and design name, plus **"Enquire on WhatsApp"**.
- **Visual Measurement Guide**:
  - Tabbed guide for **Blouse Measurements** and **Kurti / Fancy Kurti / Punjabi Suit Measurements**.
  - Custom illustrated SVG diagrams highlighting exact measurement points (bust, waist, hip, shoulder, sleeve, armhole, neck depth).
  - Quick input fields with a **"Send My Measurements on WhatsApp"** button that generates a clean formatted WhatsApp message.
- **WhatsApp Order & Fitting Booking Forms**:
  - Client-side validation (10-digit Indian phone, date validation preventing past dates or Sunday shop visits).
  - Automatically formats structured WhatsApp messages ready to send to `+91 98209 21522`.
- **Customer Reviews Carousel**:
  - Auto-rotating carousel with manual arrows, dot indicators, and pause-on-hover/touch.
- **Interactive FAQ Accordion**:
  - Answers common questions regarding turnaround time, bringing Pinterest/Instagram photos, measurements, alteration guarantees, rates enquiry, and festival rush.
- **Contact & Map**:
  - Two tap-to-call phone buttons (`+91 98209 21522` & `+91 79773 08174`), direct WhatsApp chat, "Call or WhatsApp for rates" notice, responsive Google Maps embed for Rughania Arcade, Mathuradas Road, Kandivali West, Mumbai, **"Get Directions"** link, business hours, and social link.
- **Floating WhatsApp Button**:
  - Persistent, pulsating bottom-right button for immediate mobile engagement.
- **Admin Management Portal (`admin.html`)**:
  - Password protected (default: `ambica123`).
  - Add, edit, and delete designs across all 7 categories.
  - In-browser canvas image compression: automatically shrinks heavy camera photos from mobile phones to web-optimized sizes before storing.
  - Instant live sync with the customer website via `localStorage` (`ambica_designs_v2`).
  - Export and import JSON backups to easily move data between devices.
- **SEO & Social Sharing Ready**:
  - Open Graph & Twitter Cards with custom 1200x630 banner (`images/og-banner.svg`).
  - `LocalBusiness` Schema (JSON-LD) with Kandivali West coordinates, opening hours, and both phone numbers.
  - Clean `sitemap.xml` and `robots.txt`.

---

## 📁 File Structure

```
father-buissness-main/
│
├── index.html              # Main customer-facing website
├── admin.html              # Tailor administration portal (designs catalog)
├── sitemap.xml             # Search engine XML sitemap
├── robots.txt              # Web crawler instructions
├── README.md               # Complete documentation & deployment guide
│
├── css/
│   └── style.css           # Clean, mobile-first CSS with dark mode tokens
│
├── js/
│   ├── data.js             # Initial designs, translations & storage helpers
│   └── main.js             # Interactive logic: gallery, lightbox, forms, i18n
│
└── images/
    ├── favicon.svg         # Needle, scissors & thread brand icon
    ├── og-banner.svg       # Social & WhatsApp share preview banner
    ├── designs/            # Compressed 800px product photos for all 7 categories
    │   ├── normal-blouse.jpg
    │   ├── fancy-blouse.jpg
    │   ├── embroidery-work.jpg
    │   ├── handwork.jpg
    │   ├── kurtis.jpg
    │   ├── fancy-kurtis.jpg
    │   └── punjabi-suits.jpg
    └── placeholders/       # Measurement guides & SVG onerror fallback images
        ├── guide-blouse.svg
        ├── guide-dress.svg
        ├── normal-blouse.svg
        ├── fancy-blouse.svg
        ├── embroidery.svg
        ├── handwork.svg
        ├── kurtis.svg
        ├── fancy-kurtis.svg
        └── punjabi-suits.svg
```

---

## 🛠️ How-To Guides

### 1. How to Change Phone Numbers and Shop Details
All business details are centralized in `js/data.js` under the `CONFIG` object:

```javascript
// Open js/data.js and update lines 6-22:
const CONFIG = {
  BUSINESS_NAME: "Ambica Ladies Tailor",
  GUJARATI_NAME: "અંબિકા લેડીઝ ટેલર",
  PHONE_DISPLAY: "+91 98209 21522",
  PHONE_NUMBER: "919820921522", // WhatsApp international format (without + or spaces)
  PHONE_DISPLAY_2: "+91 79773 08174",
  PHONE_NUMBER_2: "917977308174",
  ADDRESS_DISPLAY: "Shop No. 34, Rughania Arcade, Mathuradas Road, Kandivali West, Mumbai - 400067",
  ADDRESS_GUJARATI: "દુકાન નં. ૩૪, રુઘાણિયા આર્કેડ, મથુરાદાસ રોડ, કાંદિવલી વેસ્ટ, મુંબઈ - ૪૦૦૦૬૭",
  MAPS_DIRECTIONS_URL: "https://www.google.com/maps/search/?api=1&query=Rughania+Arcade+Mathuradas+Road+Kandivali+West+Mumbai",
  HOURS_DISPLAY: "Mon - Sat: 10:00 AM – 8:00 PM (Sunday Closed)",
  HOURS_GUJARATI: "સોમવાર થી શનિવાર: સવારે ૧૦ થી રાત્રે ૮ (રવિવારે રજા)",
  ADMIN_PASSWORD: "ambica123" // Change this to your preferred admin password
};
```
Also update the fallback `tel:` links and JSON-LD schema tags in `index.html` if you change the phone numbers.

---

### 2. How to Use the Admin Portal (`admin.html`)
The Admin page lets you or any family member easily maintain the website without touching code:

1. Open `admin.html` in your browser (or click the **"Tailor Admin Portal 🔒"** link in the website footer).
2. Enter the password: `ambica123` (or your updated password from `CONFIG.ADMIN_PASSWORD`).
3. **Add or Edit Designs**:
   - Click **"+ Add New Design"**.
   - Enter title in English and Gujarati.
   - Choose one of the 7 categories (*Normal Blouse, Fancy Blouse, Embroidery Work, Handwork, Kurtis, Fancy Kurtis, Punjabi Suits*).
   - Select a photo from your phone/computer. The browser will automatically compress and resize it.
   - Click **Save Design**. The design appears immediately on the main website!
4. **Moving Data Between Devices (Export / Import)**:
   - Click the **"💾 Backup & Sync"** tab.
   - Click **"Export to JSON File"** to download a backup file.
   - Send this JSON file to another device via WhatsApp or email.
   - On the other device, open `admin.html`, click **"Choose JSON File to Import"**, and select the file. All designs are restored instantly!

> **Note on Upgrading to Cloud Database (Firebase/Supabase)**:  
> Currently, the admin panel uses browser `localStorage`, which requires zero backend fees and works offline. If you'd like changes made on your laptop to automatically appear on someone else's phone without importing a file, you can connect **Firebase Firestore** by swapping the two functions `getStoredDesigns()` and `saveStoredDesigns()` in `js/data.js` with Firebase SDK calls (`getDocs` and `setDoc`).

---

### 3. How to Add Your Own Real Photos
You can add photos in two ways:

#### Option A: Via Admin Portal (Recommended for non-technical users)
1. Open `admin.html`.
2. Click **Edit** on any existing design, or **+ Add New Design**.
3. Use the file picker under **Photo Upload**. The built-in HTML5 Canvas engine will automatically resize the image to max 720px width and compress it to JPEG format to keep the site blazing fast.

#### Option B: Via File System (For web developers)
1. Place your JPEG/PNG/WebP photos inside the `images/` directory (e.g. `images/my-blouse.jpg`).
2. Open `js/data.js` and update the `image:` property of the item in `INITIAL_DESIGNS`:
   ```javascript
   image: "images/my-blouse.jpg"
   ```

---

## 🚀 Free Deployment Guide on Netlify

Netlify is the fastest, completely free host for static websites with HTTPS and automatic CDN caching:

### Method 1: Drag & Drop (Takes 60 seconds)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop) (log in or create a free account).
2. Drag and drop the whole `father-buissness-main` folder onto the webpage.
3. Netlify will deploy your site in seconds and give you a live link (e.g. `https://ambica-tailor.netlify.app`).

### Method 2: Via GitHub (Recommended for automatic updates)
1. Create a GitHub repository and push your project files.
2. In Netlify, click **"Add new site"** → **"Import an existing project"** → select **GitHub**.
3. Choose your repository.
4. Leave build command blank (since this is pure static HTML/CSS/JS) and publish directory as `/` or `.`.
5. Click **"Deploy site"**.

### Connecting a Custom Domain (e.g. `www.ambicatailor.com`)
1. Purchase a domain from any registrar (GoDaddy, Namecheap, Hostinger, Google Domains/Squarespace).
2. In Netlify, go to **Site configuration** → **Domain management** → **Add a custom domain**.
3. Type your domain (e.g., `ambicatailor.com`).
4. Update the DNS records in your domain registrar:
   - **A Record**: Point `@` to Netlify's IP `75.2.60.5`
   - **CNAME Record**: Point `www` to `your-site-name.netlify.app`
5. Netlify will automatically provision a free SSL certificate (HTTPS) within a few minutes.

---

## 📱 Browser & Device Compatibility
- Tested and verified for mobile phones (360px – 480px)
- Tablets & iPads (768px – 1024px)
- Desktops and Laptops (1280px+)
- High contrast WCAG AA compliant colors
- Native touch swipe support for lightbox and carousels
- Respects `prefers-reduced-motion`

---

## 📄 License & Credits
Handcrafted for **Ambica Ladies Tailor** (Kandivali West, Mumbai). All rights reserved.
- Design category product photos in `images/designs/` are bespoke AI-generated studio product images optimized locally (~800px wide, < 150 KB each) with zero external hotlinks.
