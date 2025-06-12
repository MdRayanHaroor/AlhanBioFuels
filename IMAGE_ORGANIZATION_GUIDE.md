# Image Organization Guide

This guide explains how to organize images in the Alhan Bio Fuels website.

## Folder Structure

### `/public/images/products/`
Contains individual product images used in:
- Product detail pages (galleries)
- Product thumbnails on home page
- Product listings on products page

**Naming Convention**: `product-name-variant-number.jpg/jpeg`
Example: `biomass-briquettes-90mm-1.jpeg`

### `/public/images/sliders/`
Contains hero slider images for the homepage carousel.

**Required Images**:
- `biomass-briquettes-slider.jpg` - For biomass briquettes slide
- `coconut-charcoal-slider.jpg` - For coconut charcoal slide  
- `cocopeat-slider.jpg` - For cocopeat products slide
- `coal-products-slider.jpg` - For coal products slide
- `logistics-slider.jpg` - For logistics services slide

**Recommended Size**: 1920x600px or similar wide format

### `/public/images/exports/`
Contains images for the exports page, organized by category:

#### `/public/images/exports/cocopeat/`
- `cocopeat-export-main.jpg` - Main image for cocopeat export section

#### `/public/images/exports/charcoal/`
- `charcoal-export-main.jpg` - Main image for charcoal export section

#### `/public/images/exports/coal/`
- `coal-export-main.jpg` - Main image for coal export section

#### `/public/images/exports/others/`
- `others-export-main.jpg` - Main image for other products export section

#### `/public/images/exports/logistics/`
- Logistics and shipping related images

### `/public/images/logo/`
Contains company logos and branding:
- `alhan-bio-fuels-logo.png` - Main logo
- `alhan-bio-fuels-logo-white.png` - White version for dark backgrounds
- `alhan-bio-fuels-icon.png` - Icon/favicon version

## Image Requirements

### General Guidelines
- **Format**: JPG/JPEG for photos, PNG for logos with transparency
- **Quality**: High resolution but web-optimized (under 500KB per image)
- **Aspect Ratio**: Maintain consistent ratios within each category

### Product Images
- **Size**: 400x400px minimum, square format preferred
- **Background**: Clean, preferably white or neutral
- **Multiple Views**: Include 2-4 images per product showing different angles

### Slider Images
- **Size**: 1920x600px (16:5 ratio)
- **Text Space**: Leave space for overlay text
- **Quality**: High resolution for hero display

### Export Images
- **Size**: 600x400px (3:2 ratio)
- **Professional**: Clean, professional product shots
- **Representative**: Should represent the product category well

## Adding New Images

1. **Choose the correct folder** based on image purpose
2. **Follow naming conventions** for consistency
3. **Optimize file size** before uploading
4. **Update relevant code files** if adding new categories
5. **Test display** on all relevant pages

## Troubleshooting

If images don't display:
1. Check file path spelling and case sensitivity
2. Verify image file exists in correct folder
3. Ensure image format is supported (jpg, jpeg, png)
4. Check browser console for 404 errors
5. Clear browser cache and refresh
\`\`\`

Now let's create a debug component to help identify image loading issues:
