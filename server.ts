import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Helper to fetch WooCommerce API with proper Basic Auth
  const handleWooCommerceRequest = async (
    req: Request,
    res: Response,
    endpoint: string,
    method: 'GET' | 'POST' = 'GET',
    bodyData?: any
  ) => {
    const wcUrl = req.headers['x-wc-url'] as string;
    const wcKey = req.headers['x-wc-key'] as string;
    const wcSecret = req.headers['x-wc-secret'] as string;

    if (!wcUrl || !wcKey || !wcSecret) {
      return res.status(400).json({
        error: 'Missing WooCommerce credentials in headers (x-wc-url, x-wc-key, x-wc-secret)',
      });
    }

    try {
      // Normalize URL
      let baseUrl = wcUrl.trim().replace(/\/$/, '');
      if (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://')) {
        baseUrl = `https://${baseUrl}`;
      }

      // WooCommerce default REST API path
      // Some WordPress sites might use index.php?rest_route=
      const apiPath = '/wp-json/wc/v3' + endpoint;
      const targetUrl = `${baseUrl}${apiPath}`;

      // Create Basic Authentication
      const auth = Buffer.from(`${wcKey}:${wcSecret}`).toString('base64');

      console.log(`[Proxy] Routing ${method} request to ${targetUrl}`);

      const fetchOptions: any = {
        method,
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': 'application/json',
          'User-Agent': 'WINNERS WooCommerce Client Proxy v1.0',
        },
      };

      if (method === 'POST' && bodyData) {
        fetchOptions.body = JSON.stringify(bodyData);
      }

      const response = await fetch(targetUrl, fetchOptions);
      const textResponse = await response.text();

      let jsonResponse;
      try {
        jsonResponse = JSON.parse(textResponse);
      } catch (err) {
        return res.status(response.status).json({
          error: 'WooCommerce returned a non-JSON response.',
          raw: textResponse.slice(0, 1000),
        });
      }

      return res.status(response.status).json(jsonResponse);
    } catch (error: any) {
      console.error(`[Proxy Error] ${error.message}`);
      return res.status(500).json({
        error: 'Failed to communicate with the WooCommerce server.',
        message: error.message,
      });
    }
  };

  // Test Connection
  app.get('/api/woocommerce/test-connection', async (req: Request, res: Response) => {
    // Attempting to fetch system status or just products with limit 1
    await handleWooCommerceRequest(req, res, '/system_status');
  });

  // Get Sync Products
  app.get('/api/woocommerce/products', async (req: Request, res: Response) => {
    const page = req.query.page || '1';
    const perPage = req.query.per_page || '20';
    const category = req.query.category ? `&category=${req.query.category}` : '';
    await handleWooCommerceRequest(req, res, `/products?page=${page}&per_page=${perPage}${category}`);
  });

  // Get Sync Categories
  app.get('/api/woocommerce/categories', async (req: Request, res: Response) => {
    await handleWooCommerceRequest(req, res, '/products/categories?per_page=100');
  });

  // Create Sync Order
  app.post('/api/woocommerce/orders', async (req: Request, res: Response) => {
    await handleWooCommerceRequest(req, res, '/orders', 'POST', req.body);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
