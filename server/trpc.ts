import { initTRPC } from '@trpc/server';
import { z } from 'zod';

const t = initTRPC.create();

export const router = t.router;
export const publicProcedure = t.procedure;

// Middleware for auth can be added here
export const protectedProcedure = t.procedure.use(async (opts) => {
  // Simple mock auth for this demonstration
  return opts.next({
    ctx: {
      user: { id: 1, name: 'Maya' },
    },
  });
});
