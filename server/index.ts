import express from 'express';
import cors from 'cors';
import * as trpcExpress from '@trpc/server/adapters/express';
import { appRouter } from './router';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());

// tRPC Adapter
app.use(
  '/trpc',
  trpcExpress.createExpressMiddleware({
    router: appRouter,
    createContext: () => ({}), // Context can be extended for auth
  })
);

app.get('/', (req, res) => {
  res.send('Maaaki API is running 🚀');
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
