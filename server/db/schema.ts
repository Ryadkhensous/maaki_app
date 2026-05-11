import { mysqlTable, serial, varchar, text, int, timestamp, boolean } from 'drizzle-orm/mysql-core';

export const users = mysqlTable('users', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password_hash: text('password_hash').notNull(),
  created_at: timestamp('created_at').defaultNow(),
});

export const recovery_entries = mysqlTable('recovery_entries', {
  id: serial('id').primaryKey(),
  user_id: int('user_id').notNull(),
  emotion_level: int('emotion_level').notNull(),
  note: text('note'),
  is_clean: boolean('is_clean').default(true),
  entry_date: timestamp('entry_date').defaultNow(),
});

export const consultations = mysqlTable('consultations', {
  id: serial('id').primaryKey(),
  user_id: int('user_id').notNull(),
  specialist_name: varchar('specialist_name', { length: 255 }),
  type: varchar('type', { length: 50 }), // chat, audio, video
  status: varchar('status', { length: 50 }).default('scheduled'),
  scheduled_at: timestamp('scheduled_at'),
  created_at: timestamp('created_at').defaultNow(),
});

export const consultation_messages = mysqlTable('consultation_messages', {
  id: serial('id').primaryKey(),
  consultation_id: int('consultation_id').notNull(),
  sender_id: int('sender_id').notNull(),
  content: text('content').notNull(), // Encrypted AES-256
  iv: varchar('iv', { length: 32 }),
  tag: varchar('tag', { length: 32 }),
  created_at: timestamp('created_at').defaultNow(),
});

export const badges = mysqlTable('badges', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  icon: varchar('icon', { length: 50 }),
});

export const user_badges = mysqlTable('user_badges', {
  id: serial('id').primaryKey(),
  user_id: int('user_id').notNull(),
  badge_id: int('badge_id').notNull(),
  earned_at: timestamp('earned_at').defaultNow(),
});
