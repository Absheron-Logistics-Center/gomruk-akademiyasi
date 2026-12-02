import app from '../gomruk-akademiyasi/server/app.js';
import { runForApp } from '../gomruk-akademiyasi/server/tenant.js';

export default function handler(req, res) {
  return runForApp('akademiyasi', () => {
    const url = new URL(req.url, 'http://localhost');
    const path = url.searchParams.get('path');
    if (!path?.startsWith('/api/')) {
      res.statusCode = 400;
      return res.end('Invalid API path');
    }
    url.searchParams.delete('path');
    req.url = `${path}${url.search ? `?${url.searchParams}` : ''}`;
    return app(req, res);
  });
}
