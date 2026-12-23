import { defineConfig, loadEnv } from 'vite';

// Serves api/intake.ts during `npm run dev`, so no proxy or Vercel CLI is needed.
export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
  return {
    plugins: [{
      name: 'local-api',
      configureServer(server) {
        server.middlewares.use('/api/intake', async (req, res) => {
          try {
            const chunks: Buffer[] = [];
            let size = 0;
            for await (const c of req) {
              if ((size += c.length) > 20000) { res.statusCode = 413; return res.end(); }
              chunks.push(c);
            }
            const { handle } = await server.ssrLoadModule('/api/intake.ts');
            const out: Response = await handle(new Request('http://localhost/api/intake', {
              method: req.method, body: chunks.length ? Buffer.concat(chunks) : undefined,
            }), fetch);
            res.statusCode = out.status;
            res.setHeader('content-type', 'application/json');
            res.end(await out.text());
          } catch {
            res.statusCode = 500;
            res.end('{"error":"Local API failed. Please use the form."}');
          }
        });
      },
    }],
  };
});
