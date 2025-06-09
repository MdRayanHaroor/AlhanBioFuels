# Logo Setup Guide for Alhan Bio Fuels Website

## 📁 Logo Folder Structure

The following folder has been created for your logo assets:

\`\`\`
public/
└── images/
    └── logo/          # Company logo and branding assets
\`\`\`

## 🎨 Recommended Logo Files

Add these logo files to `public/images/logo/`:

### Main Logo Files
- `alhan-bio-fuels-logo.png` - Main logo with company name
- `alhan-bio-fuels-logo.svg` - Vector version (recommended)
- `alhan-bio-fuels-logo-white.png` - White version for dark backgrounds
- `alhan-bio-fuels-logo-dark.png` - Dark version for light backgrounds

### Icon/Symbol Files
- `alhan-bio-fuels-icon.png` - Icon/symbol only (square format)
- `alhan-bio-fuels-icon.svg` - Vector icon
- `favicon.ico` - Website favicon (16x16, 32x32, 48x48px)

### Different Sizes (PNG format)
- `logo-32x32.png` - Small size for mobile
- `logo-64x64.png` - Medium size
- `logo-128x128.png` - Standard size
- `logo-256x256.png` - Large size for high-DPI displays

## 📐 Logo Specifications

### File Formats
- **SVG**: Preferred for web (scalable, small file size)
- **PNG**: With transparent background
- **ICO**: For favicon

### Dimensions
- **Main Logo**: Minimum 300x100px (maintain aspect ratio)
- **Square Icon**: 256x256px, 128x128px, 64x64px, 32x32px
- **Favicon**: 16x16px, 32x32px, 48x48px

### Colors
- **Primary Green**: #16a34a
- **Primary Blue**: #2563eb
- **White**: #ffffff
- **Dark**: #1f2937

## 🔧 Implementation

Once you add the logo files, they will be automatically available at:

### In Components
\`\`\`jsx
// Navbar logo
<Image src="/images/logo/alhan-bio-fuels-logo.png" alt="Alhan Bio Fuels" />

// Footer logo (white version)
<Image src="/images/logo/alhan-bio-fuels-logo-white.png" alt="Alhan Bio Fuels" />

// Icon only
<Image src="/images/logo/alhan-bio-fuels-icon.png" alt="Alhan Bio Fuels" />
\`\`\`

### Current Usage Locations
The logo will be used in:
1. **Navbar** - Main logo with company name
2. **Footer** - White version of the logo
3. **Email templates** - Logo in email headers
4. **Favicon** - Browser tab icon
5. **Mobile app icons** - If creating PWA
6. **Social media** - Open Graph images

## 📱 Favicon Setup

After adding your favicon files, update `app/layout.tsx`:

\`\`\`jsx
export const metadata: Metadata = {
  title: "Alhan Bio Fuels - Powering Industries Preserving Nature",
  description: "Leading manufacturer and supplier of premium biomass briquettes...",
  icons: {
    icon: '/images/logo/favicon.ico',
    apple: '/images/logo/logo-256x256.png',
  },
}
\`\`\`

## ✅ Quality Checklist

Before adding logos, ensure:
- [ ] Transparent background (PNG/SVG)
- [ ] High resolution (at least 300 DPI for print)
- [ ] Consistent branding colors
- [ ] Multiple size variants
- [ ] Both horizontal and square versions
- [ ] Dark and light background versions
- [ ] Vector format (SVG) for scalability

## 🎯 Brand Guidelines

### Logo Usage
- Maintain minimum clear space around logo
- Don't stretch or distort the logo
- Use appropriate version for background color
- Ensure sufficient contrast

### Colors
- Use brand colors consistently
- Provide high contrast versions
- Test on different backgrounds

## 📞 Need Help?

If you need assistance with:
- Logo file preparation
- Size optimization
- Format conversion
- Implementation

Contact your development team or refer to the component files where logos are used.
