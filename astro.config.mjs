import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://skauden.com',
  // The Web Apps page moved into the SaaS page (Web Apps tab); old links still work.
  redirects: {
    '/web-apps': '/saas#web-apps',
  },
});
