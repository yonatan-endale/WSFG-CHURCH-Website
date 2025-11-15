# Design Document: Church Rebranding

## Overview

This design document outlines the technical approach for rebranding the church website from "MAAMKC" (Misrak Addis Ababa Meserete Krestos Church) to "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ" with the short form "ወጂ ሰሚት ሙሉ ወንጌል" or "WSMWC". The rebranding involves systematic updates across multiple layers of the application including UI components, metadata, configuration files, and static assets.

## Architecture

The application is built using Next.js 15 with the App Router architecture. The rebranding changes will affect:

1. **Layout Components** - Navbar and Footer components that display branding
2. **Page Components** - Contact and home sections with church references
3. **Metadata Layer** - SEO and browser metadata in app/layout.tsx
4. **Configuration Layer** - package.json and package-lock.json
5. **Static Assets** - Logo images in the public folder
6. **Feature Components** - Modal and card components with church name references

### Component Hierarchy

```
app/layout.tsx (Metadata)
├── layout/Navbar.tsx (Logo, Mobile Menu Footer)
├── pages (Contact, Home sections)
└── layout/Footer.tsx (Logo, Copyright, Contact Info)
    └── components/donate/Modal.tsx (Bank/Check details)
```

## Components and Interfaces

### 1. Logo Management

**Current State:**

- Two logo files: `/minimal_logo.webp` (for non-scrolled state) and `/wide_logo.webp` (for scrolled state)
- Logo switching logic in Navbar based on scroll position
- Logo references in Footer

**Design Changes:**

- Consolidate to single logo file: `/logo.webp`
- Remove conditional logo switching logic
- Update all alt text to "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ"

**Implementation:**

```typescript
// Navbar.tsx - Simplified logo implementation
<Image
  src="/logo.webp"
  alt="በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ"
  width={500}
  height={100}
  className="h-12 w-auto transition-all duration-300"
/>
```

### 2. Text Content Updates

**Affected Files:**

- `layout/Navbar.tsx` - Mobile menu footer copyright
- `layout/Footer.tsx` - Copyright notice, email, logo alt text
- `app/layout.tsx` - Page title and description metadata
- `app/contact/page.tsx` - Email links and display
- `components/home/ContactSection.tsx` - Email links
- `components/home/SermonsSection.tsx` - Video titles
- `components/donate/Modal.tsx` - Bank account and check payee names

**Naming Strategy:**

- **Full Name**: "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ" - Use in page descriptions, alt text
- **Short Name**: "ወጂ ሰሚት ሙሉ ወንጌል" - Use in copyright notices, modal content
- **Abbreviation**: "WSMWC" - Use in page titles, mobile menu footer

### 3. Email Address Updates

**Current Addresses:**

- `info@maamkc.org`
- `contact@maamkc.org`

**New Address:**

- `info@wsmwc.org`

**Affected Locations:**

- Footer contact section
- Contact page email links
- Home page contact section

### 4. Metadata Configuration

**Current Metadata:**

```typescript
export const metadata: Metadata = {
  title: "MAAMKC",
  description: "Misrak Addis Ababa Meserete Krestos Church",
};
```

**New Metadata:**

```typescript
export const metadata: Metadata = {
  title: "WSMWC",
  description: "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ",
};
```

### 5. Package Configuration

**Current Configuration:**

```json
{
  "name": "maamkc",
  "version": "0.1.0"
}
```

**New Configuration:**

```json
{
  "name": "wsmwc",
  "version": "0.1.0"
}
```

## Data Models

No database or complex data models are involved in this rebranding. All changes are static content updates.

### Content Mapping Table

| Location               | Current Value                                | New Value                        | Type         |
| ---------------------- | -------------------------------------------- | -------------------------------- | ------------ |
| Navbar alt text        | "MAAMKC Logo"                                | "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ" | Full Name    |
| Navbar mobile footer   | "MAAMKC"                                     | "WSMWC"                          | Abbreviation |
| Footer copyright       | "MAAMKC"                                     | "ወጂ ሰሚት ሙሉ ወንጌል"                 | Short Name   |
| Footer email           | "info@maamkc.org"                            | "info@wsmwc.org"                 | Email        |
| Footer logo alt        | "MAAMKC Logo"                                | "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ" | Full Name    |
| Layout title           | "MAAMKC"                                     | "WSMWC"                          | Abbreviation |
| Layout description     | "Misrak Addis Ababa Meserete Krestos Church" | "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ" | Full Name    |
| Contact page email     | "contact@maamkc.org"                         | "info@wsmwc.org"                 | Email        |
| Home contact email     | "contact@maamkc.org"                         | "info@wsmwc.org"                 | Email        |
| Modal bank account     | "MKC Church"                                 | "ወጂ ሰሚት ሙሉ ወንጌል"                 | Short Name   |
| Modal check payee      | "MKC Church"                                 | "ወጂ ሰሚት ሙሉ ወንጌል"                 | Short Name   |
| Sermon titles          | "@MAAMKC"                                    | "@WSMWC"                         | Abbreviation |
| package.json name      | "maamkc"                                     | "wsmwc"                          | Kebab-case   |
| package-lock.json name | "maamkc"                                     | "wsmwc"                          | Kebab-case   |

## Error Handling

### Logo Asset Validation

**Potential Issues:**

- Missing logo.webp file
- Incorrect image format or dimensions
- Broken image references

**Handling Strategy:**

- Verify logo.webp exists in public folder before deployment
- Use Next.js Image component for automatic optimization
- Maintain aspect ratio with `w-auto` class
- Add fallback alt text for accessibility

### Email Link Validation

**Potential Issues:**

- Malformed mailto links
- Email client not configured on user device

**Handling Strategy:**

- Use standard `mailto:` protocol
- Test email links across different browsers
- Ensure email address is displayed as text alongside links

### Character Encoding

**Potential Issues:**

- Amharic characters not rendering correctly
- Font support for Ethiopic script

**Handling Strategy:**

- Ensure UTF-8 encoding in all files
- Verify font support for Amharic characters
- Test rendering across different browsers and devices
- The Geist font family may need supplementation for Ethiopic script

## Testing Strategy

### Visual Regression Testing

1. **Logo Display**

   - Verify logo appears correctly in navbar (scrolled and non-scrolled states)
   - Verify logo appears correctly in footer
   - Check logo sizing and aspect ratio
   - Test on mobile and desktop viewports

2. **Text Rendering**

   - Verify Amharic characters render correctly
   - Check text alignment and spacing
   - Test on different browsers (Chrome, Firefox, Safari)
   - Verify copyright notices display correctly

3. **Email Functionality**
   - Click email links to verify mailto: functionality
   - Verify email addresses display correctly in contact sections
   - Test on mobile devices

### Functional Testing

1. **Navigation**

   - Verify all navigation links still work
   - Test mobile menu functionality
   - Check scroll behavior with new logo

2. **Metadata**

   - Verify page title appears correctly in browser tab
   - Check meta description in page source
   - Test social media sharing (if applicable)

3. **Package Configuration**
   - Run `npm install` to verify package.json changes
   - Verify no dependency conflicts
   - Test build process: `npm run build`
   - Test development server: `npm run dev`

### Cross-Browser Testing

Test on:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Accessibility Testing

1. **Alt Text**

   - Verify all images have appropriate alt text
   - Test with screen readers

2. **Semantic HTML**
   - Ensure proper heading hierarchy maintained
   - Verify link text is descriptive

## Implementation Notes

### File Update Order

1. **Static Assets First**

   - Add logo.webp to public folder
   - Verify image loads correctly

2. **Layout Components**

   - Update Navbar.tsx (logo and mobile footer)
   - Update Footer.tsx (logo, copyright, email)

3. **Page Components**

   - Update app/layout.tsx (metadata)
   - Update app/contact/page.tsx (email)
   - Update components/home/ContactSection.tsx (email)
   - Update components/home/SermonsSection.tsx (titles)

4. **Feature Components**

   - Update components/donate/Modal.tsx (bank/check names)

5. **Configuration Files**
   - Update package.json
   - Update package-lock.json (via npm install)

### Deployment Considerations

1. **Cache Invalidation**

   - Clear CDN cache for logo images
   - Force browser cache refresh for updated pages

2. **SEO Impact**

   - Update Google Search Console with new branding
   - Monitor search rankings after deployment
   - Update any external links or references

3. **Rollback Plan**
   - Keep backup of old logo files
   - Document all changes for easy rollback
   - Test thoroughly in staging environment first

## Dependencies

No new dependencies required. All changes use existing Next.js and React functionality.

## Performance Considerations

- Single logo file reduces HTTP requests compared to two separate files
- Next.js Image component provides automatic optimization
- No impact on bundle size (text-only changes)
- Amharic characters may slightly increase HTML size but impact is negligible
