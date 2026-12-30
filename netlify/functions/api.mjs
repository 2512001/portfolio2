import serverless from 'serverless-http';
import app from '../../server/app.js';

// Support both the public URL and Netlify's internal rewrite path.
const handle = serverless(app);
export const handler = (event, context) => handle({
  ...event,
  path: event.path.replace(/^\/\.netlify\/functions\/api(?=\/|$)/, '/api'),
}, context);
