import express from 'express';
import cors from 'cors';
import { performance } from 'node:perf_hooks';

const app = express();
const PORT = Number(process.env.PORT) || 3001;

const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, true);
    },
  }),
);
app.use(express.json({ limit: '64kb' }));

// Synthetic read-only records for the portfolio API lab.
// These are NOT Nimap Infotech production metrics or real user data.
const DEMO_PROJECTS = [
  {
    id: 'decentralized-evidence',
    order: 1,
    slug: 'decentralized-evidence',
    title: 'Decentralized Evidence Management System',
    status: 'In development',
    category: 'Security & Decentralized Web',
    summary:
      'Encrypted evidence storage combined with blockchain-based integrity verification so investigators can check whether a stored file has changed.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'IPFS', 'Blockchain', 'MetaMask', 'AES-256-GCM'],
    highlights: [
      'MetaMask wallet-signature sign-in with nonce verification and JWT sessions',
      'Multi-level AES-256-GCM encryption for uploaded evidence files',
      'IPFS storage and blockchain verification to help detect tampering',
      'AI-based content verification remains in development',
    ],
    syntheticNote: 'Read-only portfolio lab record (not production data).',
  },
  {
    id: 'social-media',
    order: 2,
    slug: 'social-media',
    title: 'Social Media Platform',
    status: 'MERN stack',
    category: 'Real-Time Full-Stack App',
    summary:
      'Full-stack social platform featuring authenticated access, real-time Socket.IO messaging, and paginated infinite-scrolling feeds.',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.IO', 'JWT'],
    highlights: [
      'User authentication, protected routes, and REST APIs',
      'Socket.IO for live bidirectional user-to-user messaging',
      'Cursor/page pagination supporting incremental infinite scrolling',
    ],
    syntheticNote: 'Read-only portfolio lab record (not production data).',
  },
  {
    id: 'ai-chatbot',
    order: 3,
    slug: 'ai-chatbot',
    title: 'AI Chatbot',
    status: 'React.js and Google Gemini API',
    category: 'Interactive UI & API Integration',
    summary:
      'Responsive conversational interface sending prompts to the Google Gemini API, rendering dynamic replies, and managing chat state.',
    stack: ['React.js', 'Google Gemini API', 'JavaScript (ES6+)'],
    highlights: [
      'Responsive chat UI with client conversation state management',
      'Dynamic response rendering with loading and error handling',
      'Production API keys remain strictly server-side',
    ],
    syntheticNote: 'Read-only portfolio lab record (not production data).',
  },
];

// Middleware: capture real pipeline timing stages for /api/demo/*
app.use('/api/demo', (req, res, next) => {
  const start = performance.now();
  req.labTrace = {
    requestId: `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    method: req.method,
    path: req.originalUrl,
    receivedAt: new Date().toISOString(),
    stages: [],
  };

  const mwEnd = performance.now();
  req.labTrace.stages.push({
    name: 'Middleware',
    detail: 'CORS check, JSON parser & request tracing initialized',
    status: 'ok',
    durationMs: Number((mwEnd - start).toFixed(3)),
  });

  req.labStart = start;
  next();
});

function finalizeResponse(req, res, statusCode, payload, validationStage, handlerStage) {
  req.labTrace.stages.push(validationStage);
  if (handlerStage) req.labTrace.stages.push(handlerStage);

  const serializeStart = performance.now();
  const body = {
    ...payload,
    meta: {
      ...(payload.meta || {}),
      synthetic: true,
      disclaimer: 'Portfolio API Lab synthetic response — not Nimap Infotech production data.',
      trace: {
        requestId: req.labTrace.requestId,
        method: req.labTrace.method,
        path: req.labTrace.path,
        receivedAt: req.labTrace.receivedAt,
        stages: [
          ...req.labTrace.stages,
          {
            name: 'Response',
            detail: `HTTP ${statusCode} JSON serialized and dispatched`,
            status: statusCode >= 400 ? 'error' : 'ok',
            durationMs: Number((performance.now() - serializeStart).toFixed(3)),
          },
        ],
        serverTotalMs: Number((performance.now() - req.labStart).toFixed(3)),
      },
    },
  };

  return res.status(statusCode).json(body);
}

app.get('/api/demo/health', (req, res) => {
  const t0 = performance.now();
  return finalizeResponse(
    req,
    res,
    200,
    {
      status: 'ok',
      service: 'crafted-by-code-api-lab',
      recordCount: DEMO_PROJECTS.length,
      uptimeSeconds: Math.round(process.uptime()),
    },
    {
      name: 'Validation',
      detail: 'No query parameters required',
      status: 'ok',
      durationMs: 0.01,
    },
    {
      name: 'Handler',
      detail: 'Returned live Express lab service status',
      status: 'ok',
      durationMs: Number((performance.now() - t0).toFixed(3)),
    },
  );
});

app.get('/api/demo/projects', (req, res) => {
  const vStart = performance.now();
  const rawPage = req.query.page ?? '1';
  const rawLimit = req.query.limit ?? '2';

  const pageStr = String(rawPage);
  const limitStr = String(rawLimit);
  const page = Number(pageStr);
  const limit = Number(limitStr);

  const errors = [];
  if (!/^\d+$/.test(pageStr) || !Number.isInteger(page) || page < 1) {
    errors.push(`Invalid "page" parameter ("${pageStr}"). Must be a positive integer >= 1.`);
  }
  if (!/^\d+$/.test(limitStr) || !Number.isInteger(limit) || limit < 1 || limit > 10) {
    errors.push(`Invalid "limit" parameter ("${limitStr}"). Must be an integer between 1 and 10.`);
  }

  if (errors.length > 0) {
    return finalizeResponse(
      req,
      res,
      400,
      {
        error: {
          code: 'INVALID_PAGINATION',
          message: 'Query validation failed.',
          details: errors,
        },
      },
      {
        name: 'Validation',
        detail: errors.join(' '),
        status: 'error',
        durationMs: Number((performance.now() - vStart).toFixed(3)),
      },
      {
        name: 'Handler',
        detail: 'Skipped — rejected early with HTTP 400 Bad Request',
        status: 'skipped',
        durationMs: 0,
      },
    );
  }

  const validationStage = {
    name: 'Validation',
    detail: `Validated integer bounds: page=${page}, limit=${limit}`,
    status: 'ok',
    durationMs: Number((performance.now() - vStart).toFixed(3)),
  };

  const hStart = performance.now();
  const total = DEMO_PROJECTS.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const offset = (page - 1) * limit;
  const items = DEMO_PROJECTS.slice(offset, offset + limit);

  return finalizeResponse(
    req,
    res,
    200,
    {
      data: items,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    },
    validationStage,
    {
      name: 'Handler',
      detail: `Sliced ${items.length} of ${total} synthetic records (offset=${offset})`,
      status: 'ok',
      durationMs: Number((performance.now() - hStart).toFixed(3)),
    },
  );
});

app.get('/api/demo/projects/:id', (req, res) => {
  const vStart = performance.now();
  const id = String(req.params.id || '').trim().toLowerCase();

  if (!/^[a-z0-9-]+$/.test(id) || id.length > 64) {
    return finalizeResponse(
      req,
      res,
      400,
      {
        error: {
          code: 'INVALID_ID_FORMAT',
          message: `Project ID "${id}" contains unsupported characters.`,
        },
      },
      {
        name: 'Validation',
        detail: `ID format check failed for "${id}"`,
        status: 'error',
        durationMs: Number((performance.now() - vStart).toFixed(3)),
      },
      {
        name: 'Handler',
        detail: 'Skipped — malformed route parameter',
        status: 'skipped',
        durationMs: 0,
      },
    );
  }

  const validationStage = {
    name: 'Validation',
    detail: `Slug format accepted: "${id}"`,
    status: 'ok',
    durationMs: Number((performance.now() - vStart).toFixed(3)),
  };

  const hStart = performance.now();
  const match = DEMO_PROJECTS.find((item) => item.id === id);

  if (!match) {
    return finalizeResponse(
      req,
      res,
      404,
      {
        error: {
          code: 'PROJECT_NOT_FOUND',
          message: `No synthetic project record exists with id "${id}".`,
          availableIds: DEMO_PROJECTS.map((p) => p.id),
        },
      },
      validationStage,
      {
        name: 'Handler',
        detail: `Lookup missed for "${id}" — returning HTTP 404 Not Found`,
        status: 'error',
        durationMs: Number((performance.now() - hStart).toFixed(3)),
      },
    );
  }

  return finalizeResponse(
    req,
    res,
    200,
    { data: match },
    validationStage,
    {
      name: 'Handler',
      detail: `Matched record "${match.title}"`,
      status: 'ok',
      durationMs: Number((performance.now() - hStart).toFixed(3)),
    },
  );
});

app.use('/api/demo/*', (req, res) => {
  return finalizeResponse(
    req,
    res,
    404,
    {
      error: {
        code: 'ROUTE_NOT_FOUND',
        message: `Unknown API lab route: ${req.method} ${req.originalUrl}`,
      },
    },
    { name: 'Validation', detail: 'Route matcher exhausted', status: 'error', durationMs: 0.01 },
    { name: 'Handler', detail: 'Fallback 404 handler', status: 'skipped', durationMs: 0 },
  );
});

app.listen(PORT, () => {
  console.log(`[API Lab] Crafted by Code Express server listening on http://localhost:${PORT}`);
});
