// The whole site is static: every page is rendered to HTML at build time.
export const prerender = true
// `/zapisy/index.html` instead of `/zapisy.html`: GitHub Pages could not tell the latter from the
// `/zapisy/` folder with the individual records.
export const trailingSlash = 'always'
