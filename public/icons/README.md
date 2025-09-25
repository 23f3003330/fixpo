# PWA Icons Setup

This directory contains the Progressive Web App (PWA) icons for Repair Directory.

## Required Icons

The following icon sizes are required for a complete PWA experience:

### Standard Icons
- `icon-72x72.png` - Small icon for installation prompts
- `icon-96x96.png` - Medium icon for various UI elements
- `icon-128x128.png` - Standard icon size
- `icon-144x144.png` - Touch icon for iOS
- `icon-152x152.png` - Apple touch icon
- `icon-192x192.png` - Android Chrome icon
- `icon-384x384.png` - Large icon for splash screens
- `icon-512x512.png` - Largest icon for PWA installation

### Shortcut Icons
- `shortcut-book.png` - Icon for "Book a Service" shortcut
- `shortcut-bookings.png` - Icon for "My Bookings" shortcut
- `shortcut-search.png` - Icon for "Find Technicians" shortcut

## Icon Requirements

### Design Guidelines
- **Theme**: Blue (#3b82f6) and white color scheme
- **Content**: Wrench/tool icon representing repair services
- **Style**: Modern, clean, professional
- **Background**: Transparent or white background

### Technical Requirements
- **Format**: PNG with transparency support
- **Quality**: High quality, crisp at all sizes
- **Optimization**: Compressed for web delivery
- **Maskable**: Support for adaptive icon masks

## Generation Tools

You can generate these icons using:

### Online Tools
- [RealFaviconGenerator](https://realfavicongenerator.net/)
- [Favicon.io](https://favicon.io/)
- [PWA Builder](https://www.pwabuilder.com/)

### Command Line Tools
```bash
# Using ImageMagick
convert source-icon.png -resize 192x192 -quality 90 icon-192x192.png

# Using Sharp (Node.js)
const sharp = require('sharp')
await sharp('source-icon.png')
  .resize(192, 192)
  .png({ quality: 90 })
  .toFile('icon-192x192.png')
```

## Implementation Notes

1. **Icon Purpose**: The icons should clearly represent appliance repair services
2. **Brand Consistency**: Use consistent colors and styling across all icons
3. **Accessibility**: Ensure good contrast and visibility
4. **Performance**: Keep file sizes small for fast loading

## Testing

Test your PWA icons on:
- Chrome DevTools Application tab
- Safari Web Inspector
- Firefox Developer Tools
- Various mobile devices and screen densities

## Browser Support

- ✅ Chrome/Chromium (Android, Desktop)
- ✅ Firefox (Android, Desktop)
- ✅ Safari (iOS, macOS)
- ✅ Edge (Windows, Android)
- ✅ Samsung Internet
- ✅ Opera Mobile

## Troubleshooting

If icons don't appear correctly:
1. Check file paths in manifest.json
2. Verify file formats and sizes
3. Clear browser cache
4. Test on different devices
5. Check console for errors