import { router, publicProcedure, protectedProcedure } from './trpc';
import { z } from 'zod';

export const appRouter = router({
  // Recovery Procedures
  getRecoveryHistory: protectedProcedure.query(async ({ ctx }) => {
    // In a real app: return db.select().from(recovery_entries).where(eq(recovery_entries.user_id, ctx.user.id));
    return [
      { date: '2026-05-10', level: 3, note: 'Super journée !' },
      { date: '2026-05-09', level: 2, note: 'Un peu fatiguée.' },
    ];
  }),

  addRecoveryEntry: protectedProcedure
    .input(z.object({
      emotion_level: z.number().min(1).max(3),
      note: z.string().optional(),
    }))
    .mutation(async ({ input, ctx }) => {
      console.log(`Adding entry for user ${ctx.user.id}:`, input);
      return { success: true };
    }),

  // Badges Procedures
  getUserBadges: protectedProcedure.query(async ({ ctx }) => {
    return [
      { name: 'Premier Pas', icon: 'CheckCircle2', earned: true },
      { name: '7 Jours', icon: 'Zap', earned: true },
    ];
  }),

  // Consultations Procedures
  getUpcomingConsultations: protectedProcedure.query(async ({ ctx }) => {
    return [
      { id: 1, specialist: 'Dr. Sarah Amrani', date: 'Demain à 14:30', status: 'confirmed' }
    ];
  }),
});

export type AppRouter = typeof appRouter;
