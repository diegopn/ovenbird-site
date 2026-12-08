# Technical Blueprint

## Purpose and scope
This repository contains the public website and user manuals for Ovenbird. It presents the desktop application and provides localized installation and usage guidance.

## Site structure
- _config.yml defines the Jekyll site, base path, languages, and confirmed application metadata.
- _layouts/default.html supplies the shared page layout.
- _includes/ contains shared navigation, footer, metadata, and structured-data fragments.
- index.html, en/, and es/ hold localized landing pages.
- manual/ and localized manual routes contain user documentation and screenshots.
- src/style.css, src/script.js, and src/assets/ contain presentation, interactions, and media.
- .github/ contains repository automation.

## Rendering and maintenance
Jekyll combines page front matter, layouts, includes, and localized content. The language selector links equivalent routes, and the theme preference is stored in the browser. Keep the three language routes aligned with application behavior and describe only confirmed product capabilities.
