import { useState } from "react";
import { ArrowRight, Play, Check, MapPin, Brain, FileText, BarChart3, Sparkles } from "lucide-react";
import Footer from "../components/Footer";

function Index() {
  const [email, setEmail] = useState("");

  const features = [
    {
      icon: MapPin,
      title: "Territory Mapping",
      description: "Smart expansion mapping with AI-powered territory analysis",
      color: "bg-blue-500"
    },
    {
      icon: Brain,
      title: "AI-Powered Scoring",
      description: "Intelligent candidate scoring and market potential analysis",
      color: "bg-green-500"
    },
    {
      icon: FileText,
      title: "Auto-Generated Documentation",
      description: "Automated documentation and compliance reporting",
      color: "bg-orange-500"
    },
    {
      icon: BarChart3,
      title: "Data-Driven Insights",
      description: "Comprehensive analytics and performance tracking",
      color: "bg-purple-500"
    }
  ];

  const benefits = [
    "14-day free trial",
    "No credit card required",
    "Setup in 5 minutes"
  ];

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email submitted:", email);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with Dark Blue Gradient Background */}
      <section className="bg-hero-gradient relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-blue-400 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-green-400 rounded-full blur-3xl animate-float stagger-2"></div>
        </div>

        {/* Decorative dots */}
        <div className="absolute top-40 right-32 w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-80 right-20 w-3 h-3 bg-yellow-400 rounded-full animate-pulse stagger-1"></div>
        <div className="absolute top-80 right-40 w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse stagger-2"></div>
        
        <div className="container mx-auto px-4 py-16 lg:py-24 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Hero Content */}
            <div className="space-y-8 animate-fadeInLeft">
              {/* Green Badge */}
              <div className="inline-flex items-center space-x-2 bg-green-500/20 border border-green-500/30 px-4 py-2 rounded-full">
                <Sparkles className="h-4 w-4 text-green-400" />
                <span className="text-green-300 text-sm font-medium">AI-Powered Franchise Expansion</span>
              </div>

              {/* Main Headline */}
              <div className="space-y-6">
                <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
                  Scale Your Franchise with{" "}
                  <span className="text-blue-400">AI Intelligence</span>
                </h1>
                
                <p className="text-xl text-gray-300 leading-relaxed max-w-lg">
                  The only platform that combines smart expansion mapping, AI-powered candidate 
                  scoring, and automated documentation to accelerate your franchise growth.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="flex items-center justify-center space-x-2 px-8 py-4 bg-white text-blue-900 rounded-lg hover:bg-gray-100 transition-colors font-semibold group">
                  <span>Start Free Trial</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button className="flex items-center justify-center space-x-3 px-8 py-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-semibold">
                  <Play className="h-5 w-5" />
                  <span>Experience Live Demo</span>
                </button>
              </div>

              {/* Benefits List */}
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-white">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Platform Features */}
            <div className="animate-fadeInRight">
              <div className="glass-card rounded-2xl p-8 max-w-md ml-auto">
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white mb-2">Platform Features</h3>
                    <p className="text-gray-300">Everything you need to scale</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {features.map((feature, index) => (
                      <div 
                        key={index} 
                        className={`glass-card rounded-xl p-6 text-center hover-lift stagger-${index + 1}`}
                      >
                        <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                          <feature.icon className="h-6 w-6 text-white" />
                        </div>
                        <h4 className="font-semibold text-white text-sm mb-2">{feature.title}</h4>
                        <p className="text-xs text-gray-300 leading-relaxed">{feature.description}</p>
                      </div>
                    ))}
                  </div>

                  <div className="text-center pt-6">
                    <button className="flex items-center justify-center space-x-2 text-orange-400 hover:text-orange-300 transition-colors font-medium group mx-auto">
                      <span>Explore All Features</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>

                {/* Bottom indicator dot */}
                <div className="flex justify-center mt-6">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom decorative wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-20 text-white">
            <path 
              fill="currentColor" 
              d="M0,64L48,58.7C96,53,192,43,288,48C384,53,480,75,576,80C672,85,768,75,864,64C960,53,1056,43,1152,42.7C1248,43,1344,53,1392,58.7L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            />
          </svg>
        </div>
      </section>

      {/* Features Showcase Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeInUp">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose FranchiseMap?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of franchise professionals who trust our AI-powered platform 
              to make smarter expansion decisions and accelerate growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "95% Accuracy Rate",
                description: "Our AI models deliver industry-leading accuracy in territory analysis and candidate scoring.",
                stat: "95%"
              },
              {
                title: "500+ Franchise Brands",
                description: "Trusted by over 500 franchise brands across 50+ industries worldwide.",
                stat: "500+"
              },
              {
                title: "10,000+ Territories",
                description: "Successfully analyzed and mapped territories generating billions in franchise revenue.",
                stat: "10K+"
              }
            ].map((item, index) => (
              <div key={index} className={`text-center p-8 hover-lift animate-fadeInUp stagger-${index + 1}`}>
                <div className="text-5xl font-bold text-brand-blue mb-4">{item.stat}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter/CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto animate-fadeInUp">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ready to Scale Your Franchise?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join leading franchise brands using AI to accelerate their expansion.
            </p>
            
            <form onSubmit={handleEmailSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue"
                required
              />
              <button
                type="submit"
                className="px-8 py-3 bg-brand-blue text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Get Started
              </button>
            </form>
            
            <p className="text-sm text-gray-500 mt-4">
              No credit card required • 14-day free trial • Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Index;
