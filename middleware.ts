/**
 * Vercel Routing Middleware: password protection for the CARNET Hub pages (/HUB).
 *
 * Every request under /HUB must carry HTTP Basic Auth credentials. The browser shows its
 * own login box; any username is accepted, the password must equal the HUB_PASSWORD
 * environment variable set in Vercel (Project → Settings → Environment Variables).
 * If HUB_PASSWORD is not set, /HUB stays closed. To revoke access, change HUB_PASSWORD
 * and redeploy. The rest of the site is not affected.
 */
import { next } from '@vercel/functions/middleware';

export const config = {
  matcher: ['/HUB', '/HUB/:path*', '/hub', '/hub/:path*'],
};

const REALM = 'CARNET Hub';

async function sha256(text: string): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
}

/* Compare hashes of both values so the check takes the same time whatever the input. */
async function samePassword(given: string, expected: string): Promise<boolean> {
  const [a, b] = await Promise.all([sha256(given), sha256(expected)]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

function passwordFrom(header: string | null): string | null {
  if (!header || !header.startsWith('Basic ')) return null;
  try {
    const bytes = Uint8Array.from(atob(header.slice(6).trim()), (c) => c.charCodeAt(0));
    const decoded = new TextDecoder().decode(bytes);
    const colon = decoded.indexOf(':');
    return colon === -1 ? null : decoded.slice(colon + 1);
  } catch {
    return null;
  }
}

function page(status: number, title: string, text: string, headers: Record<string, string> = {}): Response {
  const html = `<!doctype html><html lang="hr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title></head><body style="font:16px/1.5 system-ui,sans-serif;max-width:32rem;margin:15vh auto;padding:0 16px"><h1 style="font-size:1.3rem">${title}</h1><p>${text}</p></body></html>`;
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      ...headers,
    },
  });
}

export default async function middleware(request: Request): Promise<Response> {
  const expected = process.env.HUB_PASSWORD;
  if (!expected) {
    return page(503, 'CARNET Hub nije dostupan', 'Pristup stranicama Huba još nije postavljen.');
  }

  const given = passwordFrom(request.headers.get('authorization'));
  if (given !== null && (await samePassword(given, expected))) {
    return next();
  }

  return page(401, 'Potrebna je prijava', 'Stranice CARNET Huba zaštićene su lozinkom. Osvježite stranicu i upišite lozinku koju ste dobili.', {
    'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`,
  });
}
