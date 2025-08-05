import { 
  pgTable, 
  serial, 
  text, 
  integer, 
  timestamp, 
  jsonb,
  pgEnum,
  decimal,
  boolean
} from 'drizzle-orm/pg-core';

// Enums
export const analysisStatusEnum = pgEnum('analysis_status', ['pending', 'completed', 'failed']);
export const scoreRangeEnum = pgEnum('score_range', ['excellent', 'good', 'fair', 'poor']);

// Users table
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  company: text('company'),
  role: text('role').default('user'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Territory analyses table
export const territoryAnalysesTable = pgTable('territory_analyses', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => usersTable.id),
  location: text('location').notNull(),
  state: text('state'),
  city: text('city'),
  zipCode: text('zip_code'),
  latitude: decimal('latitude', { precision: 10, scale: 8 }),
  longitude: decimal('longitude', { precision: 11, scale: 8 }),
  aiScore: integer('ai_score').notNull(),
  scoreRange: scoreRangeEnum('score_range').notNull(),
  population: integer('population'),
  medianIncome: integer('median_income'),
  competitorCount: integer('competitor_count'),
  growthRate: decimal('growth_rate', { precision: 5, scale: 2 }),
  marketPotential: integer('market_potential'),
  demographicData: jsonb('demographic_data'),
  competitionData: jsonb('competition_data'),
  marketData: jsonb('market_data'),
  status: analysisStatusEnum('status').default('pending').notNull(),
  analyzedAt: timestamp('analyzed_at').defaultNow().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Franchise brands table
export const franchiseBrandsTable = pgTable('franchise_brands', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  industry: text('industry').notNull(),
  description: text('description'),
  investmentRange: text('investment_range'),
  franchiseFee: integer('franchise_fee'),
  royaltyRate: decimal('royalty_rate', { precision: 5, scale: 2 }),
  territorySize: text('territory_size'),
  supportLevel: text('support_level'),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Territory opportunities table
export const territoryOpportunitiesTable = pgTable('territory_opportunities', {
  id: serial('id').primaryKey(),
  analysisId: integer('analysis_id').references(() => territoryAnalysesTable.id),
  brandId: integer('brand_id').references(() => franchiseBrandsTable.id),
  opportunityScore: integer('opportunity_score').notNull(),
  marketFit: text('market_fit'),
  competitiveAdvantage: text('competitive_advantage'),
  riskFactors: jsonb('risk_factors'),
  projectedRevenue: integer('projected_revenue'),
  paybackPeriod: integer('payback_period'), // in months
  recommendations: jsonb('recommendations'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Market insights table
export const marketInsightsTable = pgTable('market_insights', {
  id: serial('id').primaryKey(),
  location: text('location').notNull(),
  insightType: text('insight_type').notNull(), // 'demographic', 'economic', 'competition', etc.
  title: text('title').notNull(),
  description: text('description'),
  value: decimal('value', { precision: 15, scale: 2 }),
  unit: text('unit'),
  trend: text('trend'), // 'increasing', 'decreasing', 'stable'
  confidence: integer('confidence'), // 1-100
  source: text('source'),
  metadata: jsonb('metadata'),
  validUntil: timestamp('valid_until'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Export types
export type User = typeof usersTable.$inferSelect;
export type NewUser = typeof usersTable.$inferInsert;

export type TerritoryAnalysis = typeof territoryAnalysesTable.$inferSelect;
export type NewTerritoryAnalysis = typeof territoryAnalysesTable.$inferInsert;

export type FranchiseBrand = typeof franchiseBrandsTable.$inferSelect;
export type NewFranchiseBrand = typeof franchiseBrandsTable.$inferInsert;

export type TerritoryOpportunity = typeof territoryOpportunitiesTable.$inferSelect;
export type NewTerritoryOpportunity = typeof territoryOpportunitiesTable.$inferInsert;

export type MarketInsight = typeof marketInsightsTable.$inferSelect;
export type NewMarketInsight = typeof marketInsightsTable.$inferInsert;
