import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Map, Menu, X, ChevronDown, Globe } from "lucide-react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const products = [
    { name: "Territory Mapping", href: "/analysis", description: "AI-powered territory analysis" },
    { name: "Candidate Scoring", href: "/scoring", description: "Smart franchise candidate evaluation" },
    { name: "Market Analytics", href: "/analytics", description: "Data-driven market insights" },
    { name: "Growth Dashboard", href: "/dashboard", description: "Track your expansion progress" },
  ];

  const company = [
    { name: "About Us", href: "/about", description: "Learn about our mission" },
    { name: "Case Studies", href: "/case-studies", description: "Success stories" },
    { name: "Partners", href: "/partners", description: "Our strategic partners" },
    { name: "Careers", href: "/careers", description: "Join our team" },
  ];

  const tools = [
    { name: "ROI Calculator", href: "/tools/roi", description: "Calculate your investment returns" },
    { name: "Market Finder", href: "/tools/finder", description: "Find profitable markets" },
    { name: "Competition Analysis", href: "/tools/competition", description: "Analyze your competition" },
    { name: "API Documentation", href: "/tools/api", description: "Developer resources" },
  ];

  const navigation = [
    { name: "Products", items: products },
    { name: "Company", items: company },
    { name: "Tools", items: tools },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleDropdownToggle = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <nav ref={navRef} className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-blue to-brand-green rounded-lg flex items-center justify-center">
              <Map className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">FranchiseMap</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative">
                <button
                  onClick={() => handleDropdownToggle(item.name)}
                  className="flex items-center space-x-1 px-3 py-2 text-gray-700 hover:text-brand-blue transition-colors"
                >
                  <span className="font-medium">{item.name}</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                
                {activeDropdown === item.name && (
                  <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                    {item.items.map((subItem) => (
                      <Link
                        key={subItem.name}
                        to={subItem.href}
                        onClick={() => setActiveDropdown(null)}
                        className="block px-4 py-3 hover:bg-gray-50 transition-colors"
                      >
                        <div className="font-medium text-gray-900">{subItem.name}</div>
                        <div className="text-sm text-gray-500">{subItem.description}</div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right side actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="flex items-center space-x-2 px-3 py-2 text-gray-700 hover:text-brand-blue transition-colors">
              <Globe className="h-4 w-4" />
              <span className="font-medium">EN</span>
            </button>
            
            <button className="flex items-center space-x-2 px-4 py-2 text-brand-orange border border-brand-orange rounded-lg hover:bg-brand-orange hover:text-white transition-colors">
              <span>▶</span>
              <span className="font-medium">Try Demo</span>
            </button>
            
            <button className="px-4 py-2 text-gray-700 hover:text-brand-blue transition-colors font-medium">
              Login
            </button>
            
            <button className="px-4 py-2 bg-brand-blue text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Get Started
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:text-brand-blue hover:bg-gray-100"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="space-y-4">
              {navigation.map((item) => (
                <div key={item.name} className="space-y-2">
                  <button
                    onClick={() => handleDropdownToggle(item.name)}
                    className="flex items-center justify-between w-full px-3 py-2 text-gray-700 hover:text-brand-blue font-medium"
                  >
                    <span>{item.name}</span>
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  
                  {activeDropdown === item.name && (
                    <div className="pl-6 space-y-2">
                      {item.items.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.href}
                          onClick={() => {
                            setIsMenuOpen(false);
                            setActiveDropdown(null);
                          }}
                          className="block px-3 py-2 text-gray-600 hover:text-brand-blue"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              <div className="pt-4 space-y-2">
                <button className="w-full px-3 py-2 text-brand-orange border border-brand-orange rounded-lg hover:bg-brand-orange hover:text-white transition-colors">
                  Try Demo
                </button>
                <button className="w-full px-3 py-2 text-gray-700 hover:text-brand-blue transition-colors">
                  Login
                </button>
                <button className="w-full px-3 py-2 bg-brand-blue text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
