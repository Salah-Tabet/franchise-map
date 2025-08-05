import { useState } from "react";
import { Search, Brain, TrendingUp, MapPin, Star } from "lucide-react";

function Index() {
  const [searchQuery, setSearchQuery] = useState("");

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Advanced algorithms analyze market potential and competition"
    },
    {
      icon: MapPin,
      title: "Territory Mapping",
      description: "Visualize franchise territories with precision mapping"
    },
    {
      icon: TrendingUp,
      title: "Market Insights",
      description: "Real-time data on demographics and market trends"
    },
    {
      icon: Star,
      title: "Opportunity Scoring",
      description: "Smart scoring system to identify the best locations"
    }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement search functionality
    console.log("Searching for:", searchQuery);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            AI-Powered Franchise
            <span className="text-brand-blue"> Territory Mapping</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Discover profitable franchise opportunities with smart location analysis. 
            Our AI-driven platform helps you identify the perfect territories for expansion.
          </p>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
            <div className="flex items-center bg-card border border-border rounded-lg p-2">
              <Search className="h-5 w-5 text-muted-foreground ml-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by city, state, or ZIP code..."
                className="flex-1 px-4 py-3 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-brand-blue text-white rounded-md hover:bg-brand-blue/90 transition-colors"
              >
                Analyze Territory
              </button>
            </div>
          </form>

          <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-brand-green rounded-full mr-2"></div>
              Real-time data
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-brand-orange rounded-full mr-2"></div>
              AI-powered insights
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-brand-blue rounded-full mr-2"></div>
              Territory optimization
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Powerful Features for Smart Expansion
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to make informed franchise territory decisions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-brand-blue/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-brand-blue" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-brand-blue mb-2">10,000+</div>
              <div className="text-muted-foreground">Territories Analyzed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-brand-green mb-2">95%</div>
              <div className="text-muted-foreground">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-brand-orange mb-2">500+</div>
              <div className="text-muted-foreground">Franchise Brands</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-brand-blue">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Find Your Perfect Territory?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of franchise professionals who trust FranchiseMap for territory analysis
          </p>
          <button className="px-8 py-3 bg-white text-brand-blue rounded-md hover:bg-gray-100 transition-colors font-semibold">
            Start Free Trial
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <MapPin className="h-6 w-6 text-brand-blue" />
                <span className="font-semibold text-foreground">FranchiseMap</span>
              </div>
              <p className="text-muted-foreground mb-4">
                AI-powered franchise territory mapping and expansion platform helping businesses find the perfect locations for growth.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Platform</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Features</a></li>
                <li><a href="#" className="hover:text-foreground">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground">API</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About</a></li>
                <li><a href="#" className="hover:text-foreground">Contact</a></li>
                <li><a href="#" className="hover:text-foreground">Support</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              © 2024 FranchiseMap. All rights reserved.
            </div>
            <div className="text-sm text-muted-foreground">
              Privacy Policy • Terms of Service
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Index;
