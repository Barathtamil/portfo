# PhotoEdit Pro - Professional Photo Editing Website

A modern, responsive multi-page website for a photo-editing service company. Built with clean HTML, CSS, and vanilla JavaScript.

## Features

- **Multi-page Structure**: Home, Services, Portfolio, About Us, and Contact pages
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, minimal design with plenty of white space and elegant typography
- **Interactive Elements**:
  - Mobile hamburger menu
  - Smooth scrolling navigation
  - Portfolio lightbox with before/after slider
  - Portfolio filtering by category
  - Contact form with validation
  - Scroll animations
  - Animated statistics counters

## File Structure

```
portfo/
├── index.html          # Home page
├── services.html       # Services page with detailed service descriptions
├── portfolio.html      # Portfolio gallery with filtering and lightbox
├── about.html          # About Us page with company info
├── contact.html        # Contact page with form
├── css/
│   └── style.css      # Main stylesheet
├── js/
│   └── main.js        # JavaScript for interactions
└── README.md          # This file
```

## Getting Started

1. **Open the website**: Simply open `index.html` in your web browser
2. **Local Server (Recommended)**: For best results, use a local server:
   - Python: `python -m http.server 8000`
   - Node.js: `npx http-server`
   - VS Code: Use the Live Server extension

## Customization Guide

### 1. Replace Placeholder Images

All images currently use placeholder URLs. Replace them with your actual images:

- **Hero Section** (`index.html`): Update the `background-image` in the `.hero` class
- **Portfolio Images**: Replace placeholder URLs in `portfolio.html`
- **Service Images**: Update service detail images in `services.html`
- **About Page**: Replace team/company images in `about.html`

**Image Optimization Tips**:
- Use WebP format for better compression
- Optimize images before uploading (recommended size: under 500KB each)
- Use responsive images with `<picture>` element for different screen sizes

### 2. Update Company Information

**Brand Name**: Search and replace "PhotoEdit Pro" throughout all HTML files

**Contact Information** (`contact.html` and footer sections):
- Email: `info@photoeditpro.com`
- Phone: `+1 (555) 123-4567`
- Social media links

**About Page** (`about.html`):
- Update founding year (currently "2013")
- Modify company history and mission
- Update statistics (projects, clients, years of experience)

### 3. Customize Colors

Edit the CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #4A90E2;      /* Main brand color */
    --primary-dark: #357ABD;        /* Darker shade for hover states */
    --secondary-color: #50C878;     /* Accent color */
    --accent-color: #FF6B6B;         /* Error/alert color */
    /* ... more colors */
}
```

### 4. Update Content

- **Services**: Modify service descriptions in `services.html`
- **Portfolio**: Add your actual before/after images in `portfolio.html`
- **About**: Update company story, values, and process in `about.html`

### 5. Meta Tags & SEO

Update meta tags in each HTML file's `<head>` section:
- `<title>`: Page-specific titles
- `<meta name="description">`: SEO descriptions
- `<meta name="keywords">`: Relevant keywords

## Features Breakdown

### Navigation
- Fixed header with smooth scroll
- Mobile-responsive hamburger menu
- Active page highlighting

### Portfolio
- Grid-based gallery layout
- Category filtering (All, Fashion, Real Estate, Product, Panorama)
- Lightbox modal with before/after comparison slider
- Hover effects and smooth transitions

### Contact Form
- Real-time validation
- Required field checking
- Email format validation
- Phone number validation
- Success/error messages

### Animations
- Fade-in animations on scroll
- Animated statistics counters
- Smooth hover transitions
- Scroll-triggered animations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Tips

1. **Optimize Images**: Compress all images before use
2. **Lazy Loading**: Consider adding lazy loading for portfolio images
3. **Minify CSS/JS**: Minify files for production
4. **CDN**: Consider using a CDN for faster asset delivery

## Adding Real Images

### Recommended Image Sizes:
- **Hero Images**: 1920x1080px (or larger, will be scaled)
- **Portfolio Thumbnails**: 600x400px minimum
- **Service Images**: 800x600px
- **About Images**: 600x400px

### Image Formats:
- Use **WebP** for best compression
- Provide **JPEG** fallback for older browsers
- Use **PNG** for images with transparency

## Form Submission

The contact form currently logs to console. To make it functional:

1. **Backend Integration**: Connect to your server/API
2. **Email Service**: Use services like:
   - Formspree
   - EmailJS
   - Your own backend API

Example with Formspree:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

## Next Steps

1. Replace all placeholder images with your actual photos
2. Update all text content with your company information
3. Customize colors to match your brand
4. Set up form submission (backend or service)
5. Add Google Analytics (if needed)
6. Test on various devices and browsers
7. Optimize images for web
8. Deploy to your hosting service

## License

This template is provided as-is for your use. Customize it to fit your needs.

## Support

For questions or issues, refer to the code comments in the HTML, CSS, and JavaScript files. The code is well-commented for easy understanding and modification.

---

**Note**: All placeholder images use `via.placeholder.com`. Replace these with your actual images before going live.




