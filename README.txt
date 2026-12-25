STORIES WEBSITE — QUICK START

FILES
- index.html: website structure and page content
- style.css: layout, colours, typography, responsive design
- script.js: story data, search, category filters, reading popup, dark mode

PREVIEW
1. Extract the ZIP file.
2. Open index.html in Chrome, Edge, Firefox, or Safari.
3. Internet is required for Google Fonts and the sample Unsplash photos.

CUSTOMIZE YOUR STORIES
Open script.js and edit the stories array. Each story has:
id, category, date, read, title, excerpt, image, body.
To add a story, copy one object and change its values. Use a public image URL for image.
The category should match one of the filter names in index.html.

BEFORE PUBLISHING
- Replace hello@yourstories.example in index.html with your real contact email.
- Replace sample articles and photos with your own content and properly licensed images.
- Update the page title and description in index.html if desired.

FREE HOSTING
For a personal static site, GitHub Pages is one free option:
https://pages.github.com/
Create a public repository, upload the contents of this folder, then enable Pages in
Repository Settings > Pages > Deploy from a branch > main > /(root).
Your site will be available at https://YOUR-USERNAME.github.io/REPOSITORY-NAME/

This is a static front-end site. It does not include a server, database, admin login,
or permanent article editor. Editing script.js is how you add sample articles for now.
