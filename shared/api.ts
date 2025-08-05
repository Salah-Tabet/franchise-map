export interface DemoResponse {
  message: string;
  timestamp: string;
}

export interface PingResponse {
  message: string;
}

export interface TerritoryAnalysisRequest {
  location: string;
  userId?: number;
}

export interface TerritoryAnalysisResponse {
  id: number;
  location: string;
  aiScore: number;
  scoreRange: string;
  population: number;
  medianIncome: number;
  competitorCount: number;
  growthRate: string;
  marketPotential: number;
  demographicData: {
    ageDistribution: Record<string, number>;
    educationLevel: Record<string, number>;
  };
  competitionData: {
    directCompetitors: number;
    indirectCompetitors: number;
    marketSaturation: number;
  };
  marketData: {
    spendingPower: number;
    businessGrowth: number;
    unemploymentRate: number;
  };
  analyzedAt: Date;
}

export interface DashboardStats {
  totalAnalyses: number;
  avgScore: number;
  highScoreCount: number;
}

export interface RecentAnalysis {
  id: number;
  location: string;
  aiScore: number;
  scoreRange: string;
  analyzedAt: Date;
}

export interface MockTerritory {
  name: string;
  score: number;
  population: number;
  status: string;
}
