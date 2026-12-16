# Joshua Ruby portfolio site

Plain HTML, CSS and JavaScript. No build step, works on any static host.

## Files
- `index.html`: the page (home, about, experience, contact)
- `projects.js`: the list of portfolio projects. Edit this to add or change work.
- `site.js`: draws the work grid and the case study pages (`#project-slug` links)
- `styles.css`: all styling
- `images/`: project images. Put files here and list their names in `projects.js`.
- `assets/joshua-ruby-resume.pdf`: the downloadable resume.

## Adding a project
1. Drop images into `images/` (2000px wide or more, JPG/PNG).
2. Copy one block in `projects.js`, give it a new `slug`, and fill in the text.
3. List the image file names in `images: ["cover.jpg", "detail-1.jpg"]`. The first is the cover.

## Publishing
The site is served by GitHub Pages from the `main` branch, root folder. Any change pushed to `main` goes live within a minute or two.

To use a custom domain, add it under Settings > Pages > Custom domain and point the domain's DNS at GitHub Pages.
