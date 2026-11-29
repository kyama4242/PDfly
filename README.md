# PDfly

**[Launch the live PDFly demo](https://kyama4242.github.io/PDfly/)**

PDfly is a polished, responsive everyday tools dashboard for merging, compressing, converting, and managing PDFs and other common file types.

## Features

- Searchable tool catalog
- PDF, image, text, calculator, and converter categories
- Recently used tools
- `Cmd/Ctrl + K` keyboard shortcut for instant search
- Light and dark themes
- Voice search and spoken tool guidance

## Live demo

[View the live GitHub Pages demo](https://kyama4242.github.io/PDfly/)

The site uses relative paths for styles, scripts, images, and the favicon so assets continue to resolve from the `/PDfly/` repository subpath on GitHub Pages.

## UI preview

![PDFly Dashboard Preview](./assets/preview.svg)

## Folder structure

```text
PDfly/
|-- assets/       # Images and logo used by the site
|-- app.js        # Interactive React application
|-- index.html    # Main static page and inline browser scripts
|-- styles.css    # Shared page styles and font imports
`-- README.md     # Project overview and usage
```

## Run locally

Open `index.html` directly in a browser. `styles.css` is plain browser-ready CSS, so no build step is required.
