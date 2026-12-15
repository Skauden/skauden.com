import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://skauden.com',
  // The Web Apps page moved into the Apps page (Web Apps tab); old links still work.
  // (The old /saas address is forwarded by src/pages/saas.astro, which keeps the #part.)
  redirects: {
    '/web-apps': '/apps#web-apps',
  },
});
