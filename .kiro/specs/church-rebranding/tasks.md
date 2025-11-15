# Implementation Plan

- [x] 1. Update logo assets and references

  - Replace logo files with new logo.webp in public folder
  - Update Navbar.tsx to use single logo.webp file and remove conditional logo switching
  - Update Footer.tsx logo reference to use logo.webp
  - Update all logo alt text to "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ"
  - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [x] 2. Update layout components with new branding

  - Update Navbar.tsx mobile menu footer to display "WSMWC"
  - Update Footer.tsx copyright notice to display "ወጂ ሰሚት ሙሉ ወንጌል"
  - Update Footer.tsx contact email from "info@maamkc.org" to "info@wsmwc.org"
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 4.1, 4.2, 4.3_

- [x] 3. Update page metadata and configuration

  - Update app/layout.tsx metadata title to "WSMWC"
  - Update app/layout.tsx metadata description to "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ"
  - Update package.json name field to "wsmwc"
  - Run npm install to update package-lock.json
  - _Requirements: 3.1, 3.2, 3.3, 5.1, 5.2, 5.3_

- [x] 4. Update contact page and home sections

  - Update app/contact/page.tsx email links and display from "contact@maamkc.org" to "info@wsmwc.org"
  - Update components/home/ContactSection.tsx email links and display from "contact@maamkc.org" to "info@wsmwc.org"
  - _Requirements: 4.1, 4.2, 4.3_

- [x] 5. Update sermon titles and donation modals

  - Update components/home/SermonsSection.tsx to replace "@MAAMKC" with "@WSMWC" in sermon titles
  - Update components/donate/Modal.tsx bank account name from "MKC Church" to "ወጂ ሰሚት ሙሉ ወንጌል"
  - Update components/donate/Modal.tsx check payee name from "MKC Church" to "ወጂ ሰሚት ሙሉ ወንጌል"
  - _Requirements: 1.1, 1.2, 1.6_

- [ ] 6. Verify and test all changes
  - Build the application to check for any errors
  - Verify logo displays correctly in navbar and footer
  - Verify all text changes render correctly with Amharic characters
  - Verify email links work correctly
  - Check metadata in browser tab and page source
  - _Requirements: All requirements_
