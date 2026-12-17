// Site-wide settings. Change these when the hosting URL or analytics change.
export default {
  name: 'Leonida Index',
  tagline: 'GTA 6 cheats, trackers and guides that show what is verified.',
  // Public origin and sub-path the site is served from (no trailing slash).
  // GitHub project site: origin 'https://USER.github.io', basePath '/REPO'.
  // Custom domain or USER.github.io repo: basePath ''.
  origin: process.env.SITE_ORIGIN || 'https://leonida-index.github.io',
  basePath: process.env.SITE_BASE_PATH ?? '',
  // GoatCounter site code (the "xyz" in xyz.goatcounter.com). Empty disables analytics.
  goatcounter: process.env.GOATCOUNTER_CODE || '',
  // Google Search Console HTML-tag verification token. Empty skips the tag.
  googleVerification: process.env.GOOGLE_SITE_VERIFICATION || '',
};
