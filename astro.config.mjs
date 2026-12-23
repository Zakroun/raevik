import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), ['SITE_URL','VERCEL_PROJECT_PRODUCTION_URL']);
const host = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
const value = env.SITE_URL?.trim() || (host && (host.includes('://') ? host : 'https://' + host));
function origin(input) {
  if (!input) return undefined;
  const url = new URL(input);
  if (!/^https:\/\/[^/\\?#\s@]+\/?$/i.test(input) || url.username || url.password)
    throw new Error('Expected an HTTPS origin without credentials, path, query or fragment');
  return url.origin;
}
export default defineConfig({
  site: origin(value),
  output: 'static',
  devToolbar: { enabled: false },
});
