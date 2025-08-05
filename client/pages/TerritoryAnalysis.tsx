import { useState, useEffect } from "react";
import { MapPin, TrendingUp, Users, DollarSign, Zap, ChevronRight } from "lucide-react";
import { TerritoryAnalysisResponse, TerritoryAnalysisRequest } from "@shared/api";

function TerritoryAnalysis() {
  const [selectedTerritory, setSelectedTerritory] = useState<string>("");
  const [territoryData, setTerritoryData] = useState<TerritoryAnalysisResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mockTerritories = [
    "Austin, TX",
    "Denver, CO", 
    "Seattle, WA",
    "Miami, FL",
    "Nashville, TN"
  ];

  const analyzeTerritory = async (location: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const request: TerritoryAnalysisRequest = {
        location,
        userId: 1 // Mock user ID
      };

      const response = await fetch('/api/territory/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        throw new Error(`Analysis failed: ${response.statusText}`);
      }

      const data: TerritoryAnalysisResponse = await response.json();
      setTerritoryData(data);
    } catch (err) {
      console.error('Territory analysis error:', err);
      setError(err instanceof Error ? err.message : 'Failed to analyze territory');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-brand-green";
    if (score >= 70) return "text-brand-orange";
    return "text-red-500";
  };

  const getScoreBackground = (score: number) => {
    if (score >= 85) return "bg-brand-green";
    if (score >= 70) return "bg-brand-orange";
    return "bg-red-500";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground">Territory Analysis</h1>
          <p className="text-muted-foreground mt-2">
            AI-powered insights for franchise territory evaluation
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Territory Selection */}
          <div className="lg:col-span-1">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold text-foreground mb-4">Select Territory</h2>
              <div className="space-y-2">
                {mockTerritories.map((territory) => (
                  <button
                    key={territory}
                    onClick={() => {
                      setSelectedTerritory(territory);
                      analyzeTerritory(territory);
                    }}
                    className={`w-full text-left p-3 rounded-md border transition-colors ${
                      selectedTerritory === territory 
                        ? "bg-brand-blue text-white border-brand-blue" 
                        : "bg-background hover:bg-muted border-border"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{territory}</span>
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Analysis Results */}
          <div className="lg:col-span-2">
            {error ? (
              <div className="bg-card p-8 rounded-lg border border-border">
                <div className="text-center text-red-500">
                  <p className="text-lg font-medium mb-2">Analysis Failed</p>
                  <p className="text-sm">{error}</p>
                  <button 
                    onClick={() => selectedTerritory && analyzeTerritory(selectedTerritory)}
                    className="mt-4 px-4 py-2 bg-brand-blue text-white rounded-md hover:bg-brand-blue/90"
                  >
                    Retry Analysis
                  </button>
                </div>
              </div>
            ) : loading ? (
              <div className="bg-card p-8 rounded-lg border border-border text-center">
                <div className="animate-spin w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-muted-foreground">Analyzing territory data...</p>
                <p className="text-sm text-muted-foreground mt-2">This may take a few moments</p>
              </div>
            ) : territoryData ? (
              <div className="space-y-6">
                {/* Score Card */}
                <div className="bg-card p-6 rounded-lg border border-border">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-foreground">
                      {territoryData.location}
                    </h2>
                    <div className="flex items-center space-x-2">
                      <Zap className="h-5 w-5 text-brand-orange" />
                      <span className="text-sm text-muted-foreground">AI Score</span>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className={`text-6xl font-bold ${getScoreColor(territoryData.aiScore)} mb-2`}>
                      {territoryData.aiScore}
                    </div>
                    <div className="w-full bg-muted rounded-full h-3 mb-4">
                      <div 
                        className={`h-3 rounded-full ${getScoreBackground(territoryData.aiScore)}`}
                        style={{ width: `${territoryData.aiScore}%` }}
                      ></div>
                    </div>
                    <p className="text-muted-foreground capitalize">
                      {territoryData.scoreRange} opportunity for franchise expansion
                    </p>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-card p-6 rounded-lg border border-border">
                    <div className="flex items-center mb-4">
                      <Users className="h-6 w-6 text-brand-blue mr-3" />
                      <h3 className="text-lg font-semibold text-foreground">Population</h3>
                    </div>
                    <div className="text-3xl font-bold text-foreground mb-2">
                      {territoryData.population.toLocaleString()}
                    </div>
                    <p className="text-muted-foreground">Total population in territory</p>
                  </div>

                  <div className="bg-card p-6 rounded-lg border border-border">
                    <div className="flex items-center mb-4">
                      <DollarSign className="h-6 w-6 text-brand-green mr-3" />
                      <h3 className="text-lg font-semibold text-foreground">Median Income</h3>
                    </div>
                    <div className="text-3xl font-bold text-foreground mb-2">
                      ${territoryData.medianIncome.toLocaleString()}
                    </div>
                    <p className="text-muted-foreground">Average household income</p>
                  </div>

                  <div className="bg-card p-6 rounded-lg border border-border">
                    <div className="flex items-center mb-4">
                      <MapPin className="h-6 w-6 text-brand-orange mr-3" />
                      <h3 className="text-lg font-semibold text-foreground">Competition</h3>
                    </div>
                    <div className="text-3xl font-bold text-foreground mb-2">
                      {territoryData.competitorCount}
                    </div>
                    <p className="text-muted-foreground">Competing businesses nearby</p>
                  </div>

                  <div className="bg-card p-6 rounded-lg border border-border">
                    <div className="flex items-center mb-4">
                      <TrendingUp className="h-6 w-6 text-brand-blue mr-3" />
                      <h3 className="text-lg font-semibold text-foreground">Growth Rate</h3>
                    </div>
                    <div className="text-3xl font-bold text-foreground mb-2">
                      {territoryData.growthRate}%
                    </div>
                    <p className="text-muted-foreground">Annual population growth</p>
                  </div>
                </div>

                {/* Detailed Insights */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-card p-6 rounded-lg border border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-4">Demographics</h3>
                    <div className="space-y-3">
                      {Object.entries(territoryData.demographicData.ageDistribution).map(([age, percentage]) => (
                        <div key={age} className="flex justify-between items-center">
                          <span className="text-muted-foreground">{age}</span>
                          <span className="font-medium">{percentage}%</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-card p-6 rounded-lg border border-border">
                    <h3 className="text-lg font-semibold text-foreground mb-4">Market Data</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Spending Power</span>
                        <span className="font-medium">${territoryData.marketData.spendingPower.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Business Growth</span>
                        <span className="font-medium">{territoryData.marketData.businessGrowth}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Unemployment Rate</span>
                        <span className="font-medium">{territoryData.marketData.unemploymentRate}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <button className="flex-1 px-6 py-3 bg-brand-blue text-white rounded-md hover:bg-brand-blue/90 transition-colors">
                    Generate Full Report
                  </button>
                  <button className="px-6 py-3 border border-border text-foreground rounded-md hover:bg-muted transition-colors">
                    Save Analysis
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-card p-8 rounded-lg border border-border text-center">
                <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Select a Territory to Analyze
                </h3>
                <p className="text-muted-foreground">
                  Choose a location from the list to see detailed AI-powered insights
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TerritoryAnalysis;
