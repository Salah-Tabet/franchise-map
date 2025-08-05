import { useState, useEffect } from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { MapPin, TrendingUp, Users, Target, Eye, Star } from "lucide-react";
import { DashboardStats, RecentAnalysis, MockTerritory } from "@shared/api";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentAnalyses, setRecentAnalyses] = useState<RecentAnalysis[]>([]);
  const [mockTerritories, setMockTerritories] = useState<MockTerritory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch dashboard stats
      const statsResponse = await fetch('/api/dashboard/stats');
      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        setStats(statsData);
      }

      // Fetch recent analyses
      const recentResponse = await fetch('/api/territory/recent?limit=5');
      if (recentResponse.ok) {
        const recentData = await recentResponse.json();
        setRecentAnalyses(recentData);
      }

      // Fetch mock territories for charts
      const mockResponse = await fetch('/api/territories/mock');
      if (mockResponse.ok) {
        const mockData = await mockResponse.json();
        setMockTerritories(mockData);
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const competitionData = [
    { name: "Low", value: 35, color: "#10b981" },
    { name: "Medium", value: 45, color: "#f59e0b" },
    { name: "High", value: 20, color: "#ef4444" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent": return "text-brand-green";
      case "good": return "text-brand-orange";
      default: return "text-muted-foreground";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart },
    { id: "territories", label: "Territories", icon: MapPin },
    { id: "analytics", label: "Analytics", icon: TrendingUp }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Track your franchise territory analysis and opportunities
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="flex space-x-1 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-4 py-2 rounded-md transition-colors ${
                activeTab === tab.id
                  ? "bg-brand-blue text-white"
                  : "bg-card text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <tab.icon className="h-4 w-4 mr-2" />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "overview" && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-card p-6 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Analyses</p>
                    <p className="text-3xl font-bold text-foreground">
                      {stats?.totalAnalyses || 0}
                    </p>
                  </div>
                  <Eye className="h-8 w-8 text-brand-blue" />
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">High-Score Territories</p>
                    <p className="text-3xl font-bold text-foreground">
                      {stats?.highScoreCount || 0}
                    </p>
                  </div>
                  <Star className="h-8 w-8 text-brand-green" />
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Score</p>
                    <p className="text-3xl font-bold text-foreground">
                      {stats?.avgScore ? stats.avgScore.toFixed(1) : '0.0'}
                    </p>
                  </div>
                  <Target className="h-8 w-8 text-brand-orange" />
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Markets</p>
                    <p className="text-3xl font-bold text-foreground">
                      {recentAnalyses.length}
                    </p>
                  </div>
                  <Users className="h-8 w-8 text-brand-blue" />
                </div>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Territory Scores Chart */}
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-lg font-semibold text-foreground mb-4">Top Territory Scores</h3>
                {mockTerritories.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={mockTerritories}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="score" fill="hsl(var(--brand-blue))" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-300 flex items-center justify-center text-muted-foreground">
                    No territory data available
                  </div>
                )}
              </div>

              {/* Competition Distribution */}
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="text-lg font-semibold text-foreground mb-4">Competition Levels</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={competitionData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {competitionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Analyses */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recent Territory Analyses</h3>
              {recentAnalyses.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-muted-foreground">Location</th>
                        <th className="text-left py-3 px-4 text-muted-foreground">Score</th>
                        <th className="text-left py-3 px-4 text-muted-foreground">Status</th>
                        <th className="text-left py-3 px-4 text-muted-foreground">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentAnalyses.map((analysis) => (
                        <tr key={analysis.id} className="border-b border-border hover:bg-muted/50">
                          <td className="py-3 px-4 text-foreground font-medium">{analysis.location}</td>
                          <td className="py-3 px-4">
                            <span className={`font-bold ${getStatusColor(analysis.scoreRange)}`}>
                              {analysis.aiScore}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`capitalize ${getStatusColor(analysis.scoreRange)}`}>
                              {analysis.scoreRange}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-muted-foreground">
                            {formatDate(analysis.analyzedAt.toString())}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <MapPin className="h-8 w-8 mx-auto mb-2" />
                  <p>No analyses yet. Start by analyzing your first territory!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "territories" && (
          <div className="bg-card p-6 rounded-lg border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Territory Management</h3>
            <p className="text-muted-foreground">Territory management features coming soon...</p>
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="bg-card p-6 rounded-lg border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Advanced Analytics</h3>
            <p className="text-muted-foreground">Advanced analytics features coming soon...</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
