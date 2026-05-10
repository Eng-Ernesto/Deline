import { pgTable, uuid, varchar, timestamp, date, integer, decimal, boolean, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// ENUMS
export const releaseStatusEnum = pgEnum('release_status', ['draft', 'pending', 'live', 'takedown']);
export const distributionStatusEnum = pgEnum('distribution_status', ['processing', 'submitted', 'live', 'rejected']);
export const royaltyStatusEnum = pgEnum('royalty_status', ['unpaid', 'paid', 'pending']);
export const txTypeEnum = pgEnum('tx_type', ['in', 'out']);

// USERS
export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  firebaseUid: varchar('firebase_uid', { length: 255 }).unique().notNull(),
  email: varchar('email', { length: 255 }).unique().notNull(),
  plan: varchar('plan', { length: 50 }).default('free'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow()
});

// ARTIST_PROFILES
export const artistProfiles = pgTable('artist_profiles', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).unique().notNull(),
  genre: varchar('genre', { length: 100 }),
  bio: varchar('bio', { length: 2000 }),
  avatarR2Key: varchar('avatar_r2_key', { length: 512 }),
  epkUrl: varchar('epk_url', { length: 512 }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow()
});

// RELEASES
export const releases = pgTable('releases', {
  id: uuid('id').defaultRandom().primaryKey(),
  artistId: uuid('artist_id').references(() => artistProfiles.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 255 }).notNull(),
  type: varchar('type', { length: 50 }).notNull(), // 'Single', 'EP', 'Álbum'
  upc: varchar('upc', { length: 50 }).unique(),
  coverR2Key: varchar('cover_r2_key', { length: 512 }),
  status: releaseStatusEnum('status').default('draft'),
  releaseDate: date('release_date'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow()
});

// TRACKS
export const tracks = pgTable('tracks', {
  id: uuid('id').defaultRandom().primaryKey(),
  releaseId: uuid('release_id').references(() => releases.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 255 }).notNull(),
  isrc: varchar('isrc', { length: 50 }).unique(),
  trackNumber: integer('track_number').notNull(),
  audioR2Key: varchar('audio_r2_key', { length: 512 }),
  durationSec: integer('duration_sec'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow()
});

// PLATFORMS
export const platforms = pgTable('platforms', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  slug: varchar('slug', { length: 100 }).unique().notNull(),
  apiEndpoint: varchar('api_endpoint', { length: 512 }),
  active: boolean('active').default(true)
});

// DISTRIBUTIONS
export const distributions = pgTable('distributions', {
  id: uuid('id').defaultRandom().primaryKey(),
  releaseId: uuid('release_id').references(() => releases.id, { onDelete: 'cascade' }),
  platformId: uuid('platform_id').references(() => platforms.id, { onDelete: 'cascade' }),
  status: distributionStatusEnum('status').default('processing'),
  submittedAt: timestamp('submitted_at', { withTimezone: true }),
  liveAt: timestamp('live_at', { withTimezone: true })
});

// RELEASE_SPLITS
export const releaseSplits = pgTable('release_splits', {
  id: uuid('id').defaultRandom().primaryKey(),
  releaseId: uuid('release_id').references(() => releases.id, { onDelete: 'cascade' }),
  collaboratorName: varchar('collaborator_name', { length: 255 }).notNull(),
  collaboratorEmail: varchar('collaborator_email', { length: 255 }).notNull(),
  percentage: decimal('percentage', { precision: 5, scale: 2 }).notNull(),
  role: varchar('role', { length: 100 }).notNull()
});

// ROYALTIES
export const royalties = pgTable('royalties', {
  id: uuid('id').defaultRandom().primaryKey(),
  trackId: uuid('track_id').references(() => tracks.id, { onDelete: 'cascade' }),
  platformId: uuid('platform_id').references(() => platforms.id, { onDelete: 'cascade' }),
  period: varchar('period', { length: 50 }).notNull(), // e.g. '2025-05'
  streams: integer('streams').default(0),
  amountUsd: decimal('amount_usd', { precision: 12, scale: 4 }).default('0'),
  amountKz: decimal('amount_kz', { precision: 15, scale: 2 }).default('0'),
  status: royaltyStatusEnum('status').default('pending'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow()
});

// WALLETS
export const wallets = pgTable('wallets', {
  id: uuid('id').defaultRandom().primaryKey(),
  artistId: uuid('artist_id').references(() => artistProfiles.id, { onDelete: 'cascade' }),
  balanceKz: decimal('balance_kz', { precision: 15, scale: 2 }).default('0'),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow()
});

// WALLET_TRANSACTIONS
export const walletTransactions = pgTable('wallet_transactions', {
  id: uuid('id').defaultRandom().primaryKey(),
  walletId: uuid('wallet_id').references(() => wallets.id, { onDelete: 'cascade' }),
  type: txTypeEnum('type').notNull(),
  amountKz: decimal('amount_kz', { precision: 15, scale: 2 }).notNull(),
  reference: varchar('reference', { length: 255 }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow()
});

// NOTIFICATIONS
export const notifications = pgTable('notifications', {
  id: uuid('id').defaultRandom().primaryKey(),
  artistId: uuid('artist_id').references(() => artistProfiles.id, { onDelete: 'cascade' }),
  type: varchar('type', { length: 50 }).notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  body: varchar('body', { length: 1000 }),
  read: boolean('read').default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow()
});

// RELATIONS
export const usersRelations = relations(users, ({ one }) => ({
  artistProfile: one(artistProfiles, { fields: [users.id], references: [artistProfiles.userId] })
}));

export const artistProfilesRelations = relations(artistProfiles, ({ one, many }) => ({
  user: one(users, { fields: [artistProfiles.userId], references: [users.id] }),
  releases: many(releases),
  wallet: one(wallets, { fields: [artistProfiles.id], references: [wallets.artistId] }),
  notifications: many(notifications)
}));

export const releasesRelations = relations(releases, ({ one, many }) => ({
  artist: one(artistProfiles, { fields: [releases.artistId], references: [artistProfiles.id] }),
  tracks: many(tracks),
  distributions: many(distributions),
  splits: many(releaseSplits)
}));

export const tracksRelations = relations(tracks, ({ one, many }) => ({
  release: one(releases, { fields: [tracks.releaseId], references: [releases.id] }),
  royalties: many(royalties)
}));
