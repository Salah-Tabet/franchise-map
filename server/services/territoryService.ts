import { db, isDatabaseAvailable } from '../db/index';
import { territoryAnalysesTable, marketInsightsTable, NewTerritoryAnalysis } from '../db/schema';
import { eq, desc, sql } from 'drizzle-orm';

export interface TerritoryAnalysisRequest {
  location: string;
  userId?: number;
}

export interface TerritoryAnalysisResult {
  id: number;
  location: string;
  aiScore: number;
  scoreRange: string;
  population: number;
  medianIncome: number;
  competitorCount: number;
  growthRate: string;
  marketPotential: number;
  demographicData: any;
  competitionData: any;
  marketData: any;
  analyzedAt: Date;
}

// Simulate AI-powered territory analysis
export async function analyzeTerritory(request: TerritoryAnalysisRequest): Promise<TerritoryAnalysisResult> {
  const { location, userId } = request;
  
  // Extract city and state from location string
  const [city, state] = location.split(', ');
  
  // Generate mock analysis data (in real implementation, this would call AI services)
  const mockData = generateMockAnalysis(location);
  
  // If database is available, save the analysis
  if (isDatabaseAvailable && db) {
    try {
      const newAnalysis: NewTerritoryAnalysis = {
        userId: userId || null,
        location,
        city,
        state,
        aiScore: mockData.aiScore,
        scoreRange: mockData.scoreRange as any,
        population: mockData.population,
        medianIncome: mockData.medianIncome,
        competitorCount: mockData.competitorCount,
        growthRate: mockData.growthRate.toString(),
        marketPotential: mockData.marketPotential,
        demographicData: mockData.demographicData,
        competitionData: mockData.competitionData,
        marketData: mockData.marketData,
        status: 'completed'
      };
      
      const [analysis] = await db.insert(territoryAnalysesTable).values(newAnalysis).returning();
      
      return {
        id: analysis.id,
        location: analysis.location,
        aiScore: analysis.aiScore,
        scoreRange: analysis.scoreRange,
        population: analysis.population!,
        medianIncome: analysis.medianIncome!,
        competitorCount: analysis.competitorCount!,
        growthRate: analysis.growthRate!,
        marketPotential: analysis.marketPotential!,
        demographicData: analysis.demographicData,
        competitionData: analysis.competitionData,
        marketData: analysis.marketData,
        analyzedAt: analysis.analyzedAt
      };
    } catch (error) {
      console.error('Database error, falling back to mock data:', error);
    }
  }
  
  // Return mock data if database is not available
  return {
    id: Math.floor(Math.random() * 1000),
    location,
    aiScore: mockData.aiScore,
    scoreRange: mockData.scoreRange,
    population: mockData.population,
    medianIncome: mockData.medianIncome,
    competitorCount: mockData.competitorCount,
    growthRate: mockData.growthRate.toString(),
    marketPotential: mockData.marketPotential,
    demographicData: mockData.demographicData,
    competitionData: mockData.competitionData,
    marketData: mockData.marketData,
    analyzedAt: new Date()
  };
}

export async function getRecentAnalyses(limit: number = 10) {
  if (!isDatabaseAvailable || !db) {
    // Return mock data if database is not available
    return generateMockRecentAnalyses(limit);
  }
  
  try {
    return await db.select()
      .from(territoryAnalysesTable)
      .orderBy(desc(territoryAnalysesTable.analyzedAt))
      .limit(limit);
  } catch (error) {
    console.error('Database error, returning mock data:', error);
    return generateMockRecentAnalyses(limit);
  }
}

export async function getAnalysisById(id: number) {
  if (!isDatabaseAvailable || !db) {
    return null;
  }
  
  try {
    const [analysis] = await db.select()
      .from(territoryAnalysesTable)
      .where(eq(territoryAnalysesTable.id, id));
    
    return analysis;
  } catch (error) {
    console.error('Database error:', error);
    return null;
  }
}

export async function getAnalysisStats() {
  if (!isDatabaseAvailable || !db) {
    // Return mock stats if database is not available
    return {
      totalAnalyses: 127,
      avgScore: 84.5,
      highScoreCount: 23
    };
  }
  
  try {
    const [stats] = await db.select({
      totalAnalyses: sql<number>`count(*)`,
      avgScore: sql<number>`avg(${territoryAnalysesTable.aiScore})`,
      highScoreCount: sql<number>`count(*) filter (where ${territoryAnalysesTable.aiScore} >= 85)`
    }).from(territoryAnalysesTable);
    
    return stats;
  } catch (error) {
    console.error('Database error, returning mock stats:', error);
    return {
      totalAnalyses: 127,
      avgScore: 84.5,
      highScoreCount: 23
    };
  }
}

// Mock data generation (replace with real AI/data services)
function generateMockAnalysis(location: string) {
  const baseScore = Math.floor(Math.random() * 40) + 60; // 60-100
  
  return {
    aiScore: baseScore,
    scoreRange: baseScore >= 85 ? 'excellent' : baseScore >= 70 ? 'good' : 'fair',
    population: Math.floor(Math.random() * 500000) + 100000,
    medianIncome: Math.floor(Math.random() * 30000) + 45000,
    competitorCount: Math.floor(Math.random() * 20) + 5,
    growthRate: parseFloat((Math.random() * 8 + 2).toFixed(1)),
    marketPotential: Math.floor(Math.random() * 100) + 1,
    demographicData: {
      ageDistribution: {
        "18-24": Math.floor(Math.random() * 20) + 10,
        "25-34": Math.floor(Math.random() * 25) + 15,
        "35-44": Math.floor(Math.random() * 20) + 15,
        "45-54": Math.floor(Math.random() * 20) + 10,
        "55+": Math.floor(Math.random() * 30) + 20
      },
      educationLevel: {
        "high_school": Math.floor(Math.random() * 30) + 20,
        "some_college": Math.floor(Math.random() * 25) + 15,
        "bachelors": Math.floor(Math.random() * 25) + 15,
        "advanced": Math.floor(Math.random() * 20) + 5
      }
    },
    competitionData: {
      directCompetitors: Math.floor(Math.random() * 10) + 2,
      indirectCompetitors: Math.floor(Math.random() * 15) + 5,
      marketSaturation: Math.floor(Math.random() * 80) + 20
    },
    marketData: {
      spendingPower: Math.floor(Math.random() * 50000) + 30000,
      businessGrowth: parseFloat((Math.random() * 10 + 2).toFixed(1)),
      unemploymentRate: parseFloat((Math.random() * 5 + 2).toFixed(1))
    }
  };
}

function generateMockRecentAnalyses(limit: number) {
  const locations = ["Austin, TX", "Denver, CO", "Seattle, WA", "Miami, FL", "Nashville, TN"];
  const analyses = [];
  
  for (let i = 0; i < Math.min(limit, locations.length); i++) {
    const mockData = generateMockAnalysis(locations[i]);
    analyses.push({
      id: i + 1,
      location: locations[i],
      aiScore: mockData.aiScore,
      scoreRange: mockData.scoreRange,
      analyzedAt: new Date(Date.now() - i * 24 * 60 * 60 * 1000) // i days ago
    });
  }
  
  return analyses;
}
