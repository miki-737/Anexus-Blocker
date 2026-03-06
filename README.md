# 🛡️ Anexus Ad Blocker Chrome

A powerful, free and premium ad blocker for Chrome that blocks banners, pop-ups, video ads and trackers.

## 📋 Features

### ✅ Free Version
- ✓ Blocks banners and text ads
- ✓ Blocks pop-ups and ad modals
- ✓ Blocks basic trackers
- ✓ Blocked ads counter
- ✓ Toggle to enable/disable the blocker
- ✓ Clean and easy-to-use interface
- ✓ Compatible with all websites

### 🌟 Premium Features (PayPal)
- ✓ Advanced blocking of YouTube and social networks
- ✓ Advanced tracker blocking
- ✓ Unlimited ad counter
- ✓ Detailed privacy reports
- ✓ Usage statistics
- ✓ Priority support
- ✓ Access to exclusive new features

## 📁 File Structure

```
Anexus/
├── manifest.json           # Extension configuration
├── background.js           # Service Worker (main logic)
├── popup.html              # Popup interface
├── popup.css               # Popup styles
├── popup.js                # Popup logic
├── content.js              # Script injected into web pages
├── options.html            # Advanced settings page
├── icons/                  # Icons folder
│   ├── icon-16.png
│   ├── icon-32.png
│   ├── icon-48.png
│   └── icon-128.png
└── README.md               # This file
```

## 🚀 Development Installation

### Step 1: Download/Clone the Files
```bash
cd Anexus
```

### Step 2: Create Icons
Place PNG images in `icons/`:
- `icon-16.png` (16x16px)
- `icon-32.png` (32x32px)
- `icon-48.png` (48x48px)
- `icon-128.png` (128x128px)

### Step 3: Load in Chrome

1. Open **Chrome** → enter `chrome://extensions/` in the address bar
2. Enable **"Developer mode"** (top right)
3. Click **"Load unpacked"**
4. Select the `Anexus` folder
5. The extension is installed!

## 📖 How It Works

### General Architecture

```
┌─────────────────────────────────────┐
│   USER OPENS POPUP                  │
│   (popup.html/popup.js)             │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│   BACKGROUND SERVICE WORKER         │
│   (background.js)                   │
│   - Blocking logic                  │
│   - Storage                         │
│   - Communication                   │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│   CONTENT SCRIPT (content.js)       │
│   - Injected into each page         │
│   - Hides ads in the DOM            │
└─────────────────────────────────────┘
```

### Blocking Flow

1. **On the Network**: `background.js` intercepts HTTP requests for ads
2. **In the DOM**: `content.js` hides elements with ad selectors
3. **MutationObserver**: Watches DOM changes to block new ads
4. **Counter**: Increments each time an ad is blocked

### Blocking Patterns

The extension uses patterns similar to EasyList:

```javascript
// Common ad URLs
- /ad.doubleclick.net/
- /googleadservices.com/
- /googlesyndication.com/
- /facebook.com.*ads/
- /amazon-adsystem.com/

// Ad CSS selectors
- .adsbygoogle
- [data-ad-slot]
- [data-ad-client]
- .ad-container
- .banner-ad
- .ytp-ad-module
- [data-feed-context="ad"]
```

## 💾 Storage (chrome.storage)

```javascript
// Data structure
{
  "settings": {
    "enabled": true,
    "blockAds": true,
    "blockTrackers": true,
    "blockPopups": true,
    "blockVideos": true
  },
  "blockCount": 1234,
  "isPremium": false,
  "premiumToken": "tk_1234567890abc",
  "premiumDate": "2024-03-05T14:30:00.000Z"
}
```

## 💳 Payment System (PayPal)

### PayPal Configuration

1. **Create Donation Button**:
   - Go to paypal.com
   - Create a one-time donation button ($4.99)
   - Copy the PayPal.me link or IPN

2. **Integration in Anexus**:
   ```javascript
   // In popup.js
   const paypalProductUrl = 'https://www.paypal.me/your-user/4.99';
   
   confirmPayment.addEventListener('click', () => {
     chrome.tabs.create({ url: paypalProductUrl });
   });
   ```

3. **Payment Verification**:
   ```javascript
   // After payment, user enters Token in popup
   // Saved in chrome.storage.local
   await chrome.storage.local.set({
     isPremium: true,
     premiumToken: 'user_manual_token'
   });
   ```

### Premium Activation Flow

```
User clicks "Upgrade to Premium"
        ↓
Modal opens with features and price
        ↓
User clicks "Go to PayPal"
        ↓
PayPal opens in new tab
        ↓
User completes payment
        ↓
User returns and pastes Transaction Token/ID
        ↓
Token saved in chrome.storage
        ↓
✓ Premium features unlocked
```

## 🔧 Customization

### Add New Blocking Patterns

In `background.js`, edit `AD_PATTERNS`:

```javascript
const AD_PATTERNS = {
  banners: [
    /your-custom-pattern/i,
    /another-pattern/i
  ]
};
```

### Add New CSS Selectors

In `content.js`, edit `AD_SELECTORS`:

```javascript
const AD_SELECTORS = {
  custom: [
    '.your-custom-selector',
    '[data-your-attribute]'
  ]
};
```

### Change Colors and Themes

In `popup.css`, modify the variables:

```css
/* Main colors */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Change to your colors */
background: linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%);
```

## 📊 Debugging

### View Logs in Console

1. On any page, open DevTools (F12)
2. Look for `[Anexus]` messages in the console

### Inspect Background Service Worker

1. Open `chrome://extensions/`
2. Find "Anexus" → Click "Details"
3. Click "Inspect extension views" → "service worker"

### Inspect Popup

1. Right-click on the Anexus icon
2. Select "Inspect popup"

## 🚢 Publishing on Chrome Web Store

### Step 1: Prepare Files

```bash
# Package the extension
mkdir dist
cp -r Anexus/* dist/
cd dist
zip -r ../anexus.zip .
```

### Step 2: Register on Chrome Web Store

1. Go to [https://chrome.google.com/webstore/developer/dashboard](https://chrome.google.com/webstore/developer/dashboard)
2. Sign in with your Google account
3. Pay the registration fee ($5)

### Step 3: Create New App

1. Click "Create app"
2. Select "Extension"
3. Upload `anexus.zip`

### Step 4: Complete Information

- **Name**: Anexus Ad Blocker
- **Description**: Free and premium ad blocker
- **Icon**: 128x128px PNG
- **Screenshots**: 3-5 screenshots (1280x800px)
- **Category**: Productivity
- **Languages**: English, Spanish
- **Permissions**: Explain why you need each permission

### Step 5: Submit for Review

1. Click "Submit for review"
2. Google will review your extension (3-7 days)
3. If approved, it will appear on the Chrome Web Store!

## 📝 Terms of Service & Privacy

### Data We Collect

- **Ad counter** (stored locally)
- **User settings** (stored locally)
- **Payment token** (premium, stored locally)

### What We DON'T Do

❌ We don't sell data  
❌ We don't track your browsing  
❌ We don't access passwords  
❌ We don't modify content without permission  

## 🤝 Contribute

To report bugs or suggest features:
- Email: support@anexus-blocker.example.com
- GitHub: [Your repository]
- Twitter: @anexus_blocker

## 📄 License

Anexus © 2024. All rights reserved.
- Free Version: Free License
- Premium Version: According to Terms of Service

## 🆘 Support

If you have problems:

1. **The extension doesn't block anything**:
   - Check that it's activated (toggle in the popup)
   - Reload the page (Ctrl+R)
   - Clear cache (chrome://settings/clearBrowserData)

2. **A page looks bad**:
   - Disable "Aggressive blocking" in options
   - Add the site to the whitelist (in development)

3. **The counter doesn't update**:
   - Open the console (F12) and look for errors
   - Restart Chrome

4. **Premium doesn't work**:
   - Verify you entered the correct token
   - Clear local storage (chrome://extensions)

## 🔐 Security

- Instant synchronization with Chrome (no external server)
- Encrypted local storage
- No telemetry or tracking

## 📈 Future Roadmap

- [ ] Whitelist of sites
- [ ] Advanced statistics
- [ ] Cloud synchronization (Premium)
- [ ] Ad blocking by category
- [ ] Customizable dark mode
- [ ] Export/import settings
- [ ] Developer API

## 🎉 Cambios Recientes (v1.0.0)

- ✨ Inicial release
- 🎨 Interfaz pulida
- 🚀 Optimización de rendimiento
- 🔒 Mejoras de seguridad

---

**Gracias por usar Anexus. ¡Navega sin anuncios! 🛡️**
