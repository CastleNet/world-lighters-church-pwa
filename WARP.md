# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Environment Setup

### Running the Application
```bash
# Install dependencies
npm install

# Start development server with live reload
npm start
# OR
npm run dev

# Both commands start live-server on port 3000
```

### Static Build Information
This is a client-side static web application that requires no build process:
```bash
npm run build  # Returns message: "Static site - no build process needed"
```

### Testing the Application
Open `index.html` directly in a browser or use the live-server commands above. The app is fully functional as a static site.

## Project Architecture

### Application Structure
- **Frontend-only application**: Pure HTML5, CSS3, and vanilla JavaScript (ES6+)
- **Bootstrap 5 framework**: Used for responsive design and UI components
- **Single Page Application (SPA)**: All sections are on one page with smooth scrolling navigation
- **Component-based design**: JavaScript handles dynamic content loading for books, programs, and videos

### Core Application Flow
1. **Data Layer**: Static data arrays in `app.js` (booksData, programsData, videosData) + JSON sample data
2. **Rendering Layer**: Template literal functions that generate HTML dynamically
3. **Interaction Layer**: Event handlers for user interactions (donations, registrations, purchases)
4. **Navigation Layer**: Smooth scrolling between sections with intersection observers

### Key Files Structure
```
├── index.html              # Main SPA with all sections
├── assets/css/styles.css   # Custom CSS with CSS variables and animations  
├── assets/js/app.js        # All JavaScript functionality and data
├── data/sample-data.json   # Structured sample data (more detailed than JS arrays)
└── package.json           # Dependencies and scripts
```

## Key Development Patterns

### Data Management
- **Static Arrays**: Core data stored in JavaScript arrays at top of `app.js`
- **Template Rendering**: Uses ES6 template literals with `.map()` for dynamic HTML generation
- **Sample Data**: `sample-data.json` contains more detailed structured data for reference

### Dynamic Content Loading
```javascript
// Pattern: Load and render content sections
function loadBooks(count = 3) { /* renders book cards */ }
function loadPrograms() { /* renders program cards */ }
function loadVideos(count = 3) { /* renders video cards */ }
```

### Interactive Features Implementation
- **Modal System**: Uses Bootstrap modals for donation forms
- **Registration System**: Simulated with confirm dialogs and alerts
- **Purchase Flow**: Placeholder functionality with user feedback
- **Form Processing**: Client-side validation with simulated server responses

### Animation System
- **CSS Animations**: Keyframe animations for floating elements
- **Intersection Observer**: Fade-in animations triggered on scroll
- **Hover Effects**: CSS transforms and transitions for interactive elements

## Common Development Tasks

### Adding New Content

**Add a new book:**
```javascript
// In assets/js/app.js - add to booksData array
{
    id: newId,
    title: "Book Title",
    author: "Author Name", 
    price: 19.99,
    description: "Description...",
    icon: "bootstrap-icon-name"
}
```

**Add a new program:**
```javascript
// In assets/js/app.js - add to programsData array
{
    id: newId,
    title: "Program Name",
    date: "Jan 15",
    year: "2025", 
    time: "7:00 PM",
    description: "Description...",
    speaker: "Speaker Name",
    location: "Location"
}
```

**Add a new video:**
```javascript
// In assets/js/app.js - add to videosData array
{
    id: newId,
    title: "Video Title",
    speaker: "Speaker Name",
    duration: "42:30",
    date: "Dec 15, 2024",
    description: "Description...",
    views: 1000
}
```

### Styling Customization

**Update church branding colors:**
```css
/* In assets/css/styles.css */
:root {
    --primary-color: #0d6efd;        /* Main brand color */
    --secondary-color: #6c757d;      /* Secondary elements */
    --success-color: #198754;        /* Success states */
    --warning-color: #ffc107;        /* Warning states */
}
```

**Create new card components:**
Follow existing patterns with `.card-name` classes that include:
- Hover transforms (`translateY(-5px)`)
- Box shadow transitions
- Border radius (15px standard)
- Gradient backgrounds using CSS custom properties

### JavaScript Extension Points

**Add new interactive features:**
1. Create handler function (e.g., `function handleNewFeature() {}`)
2. Add event listeners in `initializeNavigation()` or create new init function
3. Call from `DOMContentLoaded` event listener
4. Follow existing patterns for user feedback (alerts, modal updates)

**Add new navigation sections:**
1. Add HTML section with `id` attribute
2. Add navigation link in navbar pointing to `#section-id`
3. Smooth scrolling is automatically handled by existing `initializeNavigation()`

## External Dependencies

### CDN Resources (automatically loaded)
- Bootstrap 5.3.0 CSS and JS
- Bootstrap Icons 1.11.0
- No additional JavaScript frameworks or libraries

### Development Dependencies
- `live-server`: Development server with auto-reload
- `bootstrap` & `bootstrap-icons`: UI framework (also available via CDN)

## Church-Specific Context

### Ministry Structure
- **Primary Services**: Sunday worship, Wednesday Bible study, Friday prayer
- **Key Ministries**: Youth, Women's, Men's, Children's, Music, Community Outreach
- **Leadership**: Pastor Johnson (main pastor), various ministry leaders

### Church Features
- **Giving Portal**: Tithes, offerings, seed donations, missions support
- **Bookstore**: Christian books with purchase simulation
- **Video Library**: Sermon collection with metadata
- **Event Registration**: Program signup with capacity tracking
- **Multi-level Navigation**: Single-page sections with smooth scrolling

### Church Contact Information
```
World Lighters Church
Address: 123 Faith Avenue, Light City, LC 12345
Phone: (555) 123-4567
Email: info@worldlighterschurch.org
Website: www.worldlighterschurch.org
```

## Performance Considerations

### Optimization Patterns
- **Lazy Loading**: Books and videos load in chunks (initial 3, expand to all)
- **Efficient DOM Updates**: Uses innerHTML with template literals rather than createElement
- **CSS Animation Performance**: Uses transform and opacity (GPU-accelerated properties)
- **Image Optimization**: Uses Bootstrap icons instead of images where possible

### Browser Compatibility
- Modern browsers (Chrome 60+, Firefox 60+, Safari 12+, Edge 79+)
- Uses ES6+ features (template literals, arrow functions, const/let)
- Bootstrap 5 compatibility requirements apply

## Progressive Web App (PWA) Features

### PWA Implementation
- **Web App Manifest**: `manifest.json` with app metadata, icons, and installation settings
- **Service Worker**: `sw.js` provides offline functionality and caching
- **App Icons**: Multiple sizes (72px to 512px) in `icons/` directory
- **Install Prompts**: Automatic installation prompts for users
- **Offline Support**: App works without internet connection

### PWA Files
```
├── manifest.json           # App configuration and metadata
├── sw.js                  # Service worker for offline functionality  
├── icons/                 # App icons in multiple sizes
│   ├── icon-72x72.png    # Small icon
│   ├── icon-192x192.png  # Standard icon
│   └── icon-512x512.png  # Large icon (+ others)
├── create-icons.html      # Icon generator tool
└── PWA-README.md         # PWA setup and usage guide
```

### Installation Process
Users can install the app by:
1. **Android/Desktop**: Click install prompt that appears automatically
2. **iOS Safari**: Share button → "Add to Home Screen"
3. **Manual**: Browser menu → "Install app" or "Add to Home Screen"

### PWA Development Tasks

**Update app icons:**
1. Open `create-icons.html` in browser
2. Generate new icons with custom design
3. Download and replace files in `icons/` directory

**Update cache version:**
```javascript
// In sw.js - increment version numbers
const CACHE_NAME = 'world-lighters-church-v1.1.0';
```

**Test PWA functionality:**
- Check service worker registration in browser DevTools
- Test offline functionality 
- Verify install prompt appears
- Test on multiple devices and browsers

## Security Notes

### Current Implementation
- **Client-side only**: No server-side processing or data storage
- **Simulated transactions**: All donations, purchases, registrations use alerts/confirms
- **No sensitive data**: No real payment processing or personal data storage
- **PWA Security**: Service worker only caches public resources

### Production Considerations
When implementing real functionality:
- **HTTPS Required**: PWAs must be served over HTTPS
- Implement server-side payment processing
- Add input sanitization and validation
- Consider GDPR compliance for visitor data
- Add proper authentication for admin features
- Secure service worker caching strategy

<citations>
<document>
<document_type>WARP_DOCUMENTATION</document_type>
<document_id>getting-started/quickstart-guide/coding-in-warp</document_id>
</document>
</citations>