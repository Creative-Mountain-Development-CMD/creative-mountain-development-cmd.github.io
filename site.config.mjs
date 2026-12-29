// Where the site is published. Both can be overridden by environment variables,
// which is how the GitHub Pages workflow sets them.
//   github.io address:  SITE_URL=https://<owner>.github.io  BASE_PATH=/<repo>
//   own domain:         SITE_URL=https://example.com        BASE_PATH=/
export const SITE_URL = process.env.SITE_URL || 'http://localhost:4321';
export const BASE_PATH = process.env.BASE_PATH || '/';
