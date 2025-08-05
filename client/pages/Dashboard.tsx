import { useState } from "react";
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

function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const territoryScores = [
    { name: "Austin, TX", score: 92 },
    { name: "Denver, CO", score: 88 },
    { name: "Seattle, WA", score: 85 },
    { name: "Miami, FL", score: 78 },
    { name: "Nashville, TN", score: 82 }
  ];

  const marketData = [
    { name: "Q1", opportunities: 24, analyzed: 18 },
    { name: "Q2", opportunities: 32, analyzed: 28 },
    { name: "Q3", opportunities: 28, analyzed: 25 },
    { name: "Q4", opportunities: 35, analyzed: 32 }
  ];

  const competitionData = [
    { name: "Low", value: 35, color: "#10b981" },
    { name: "Medium", value: 45, color: "#f59e0b" },
    { name: "High", value: 20, color: "#ef4444" }
  ];

  const recentAnalyses = [
    { location: "Austin, TX", score: 92, date: "2024-01-15", status: "excellent" },
    { location: "Denver, CO", score: 88, date: "2024-01-14", status: "excellent" },
    { location: "Seattle, WA", score: 85, date: "2024-01-13", status: "good" },
    { location: "Miami, FL", score: 78, date: "2024-01-12", status: "good" },
    { location: "Nashville, TN", score: 82, date: "2024-01-11", status: "good" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent": return "text-brand-green";
      case "good": return "text-brand-orange";
      default: return "text-muted-foreground";
    }
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart },
    { id: "territories", label: "Territories", icon: MapPin },
    { id: "analytics", label: "Analytics", icon: TrendingUp }
  ];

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
                    <p className="text-3xl font-bold text-foreground">127</p>
                  </div>
                  <Eye className="h-8 w-8 text-brand-blue" />
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">High-Score Territories</p>
                    <p className="text-3xl font-bold text-foreground">23</p>
                  </div>
                  <Star className="h-8 w-8 text-brand-green" />
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg. Score</p>
                    <p className="text-3xl font-bold text-foreground">84.5</p>
                  </div>
                  <Target className="h-8 w-8 text-brand-orange" />
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Markets</p>
                    <p className="text-3xl font-bold text-foreground">12</p>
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
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={territoryScores}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" fill="hsl(var(--brand-blue))" />
                  </BarChart>
                </ResponsiveContainer>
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
                    {recentAnalyses.map((analysis, index) => (
                      <tr key={index} className="border-b border-border hover:bg-muted/50">
                        <td className="py-3 px-4 text-foreground font-medium">{analysis.location}</td>
                        <td className="py-3 px-4">
                          <span className={`font-bold ${getStatusColor(analysis.status)}`}>
                            {analysis.score}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`capitalize ${getStatusColor(analysis.status)}`}>
                            {analysis.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-muted-foreground">{analysis.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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
