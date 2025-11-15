# Requirements Document

## Introduction

This document outlines the requirements for rebranding the church website from its current naming conventions (MKC, MMKC, MAAMKC, Misrak Addis Ababa Meserete Krestos Church) to the new official name "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ". The rebranding includes updating all text references, metadata, email addresses, and logo assets throughout the application.

## Glossary

- **Application**: The Next.js church website application
- **Brand Assets**: Logo images and visual identity elements stored in the public folder
- **Metadata**: SEO and browser-related information including page titles and descriptions
- **Contact Information**: Email addresses and organizational references in contact sections
- **Package Configuration**: npm package.json and package-lock.json files containing project metadata

## Requirements

### Requirement 1

**User Story:** As a website visitor, I want to see the correct church name "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ" throughout the website, so that I can identify the church accurately

#### Acceptance Criteria

1. WHEN a user views any page of THE Application, THE Application SHALL display "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ" instead of "MAAMKC", "MKC", or "MMKC"
2. WHERE space is limited or a short version is needed, THE Application SHALL display "ወጂ ሰሚት ሙሉ ወንጌል" or "WSMWC"
3. THE Application SHALL update all text content in layout components (Navbar, Footer) to reference "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ" or its short form where appropriate
4. THE Application SHALL update all text content in page components (Contact, Home sections) to reference "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ" or its short form where appropriate
5. THE Application SHALL update copyright notices to display "ወጂ ሰሚት ሙሉ ወንጌል" or "WSMWC"
6. THE Application SHALL update modal and card components that reference "MKC Church" to display "ወጂ ሰሚት ሙሉ ወንጌል"

### Requirement 2

**User Story:** As a website visitor, I want to see the updated church logo, so that I can recognize the church's visual identity

#### Acceptance Criteria

1. THE Application SHALL use the logo file at /logo.webp for all logo displays
2. THE Application SHALL update all logo image references from /minimal_logo.webp and /wide_logo.webp to /logo.webp
3. THE Application SHALL update all alt text attributes for logo images to reference "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ"
4. WHEN a user views THE Application, THE Application SHALL display the logo from /logo.webp in the navigation bar
5. WHEN a user views THE Application, THE Application SHALL display the logo from /logo.webp in the footer

### Requirement 3

**User Story:** As a search engine or browser, I want to receive accurate metadata about the church, so that I can display correct information in search results and browser tabs

#### Acceptance Criteria

1. THE Application SHALL update the page title metadata to "ወጂ ሰሚት ሙሉ ወንጌል" or "WSMWC"
2. THE Application SHALL update the page description metadata to accurately describe "በኢትዮጵያ ሙሉ ወንጌል ቤ/ክ ወጂ ሰሚት አጥቢያ"
3. THE Application SHALL update the package.json name field to "wsmwc"

### Requirement 4

**User Story:** As a website visitor, I want to use the correct email address to contact the church, so that my messages reach the intended organization

#### Acceptance Criteria

1. THE Application SHALL update all email addresses from "info@maamkc.org" and "contact@maamkc.org" to "info@wsmwc.org"
2. WHEN a user clicks on an email link in THE Application, THE Application SHALL open the user's email client with "info@wsmwc.org"
3. THE Application SHALL display "info@wsmwc.org" in all contact information sections

### Requirement 5

**User Story:** As a developer, I want the project configuration files to reflect the correct church name, so that the codebase is properly identified

#### Acceptance Criteria

1. THE Application SHALL update the package.json name field to use a kebab-case version of the new church name
2. THE Application SHALL update the package-lock.json name field to match the package.json name field
3. THE Application SHALL maintain all existing dependencies and version numbers during the name update
