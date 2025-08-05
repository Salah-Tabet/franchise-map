import { useState, useEffect } from "react";
import { DemoResponse } from "@shared/api";

function Index() {
  const [demoData, setDemoData] = useState<DemoResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchDemo = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/demo");
      const data: DemoResponse = await response.json();
      setDemoData(data);
    } catch (error) {
      console.error("Failed to fetch demo:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDemo();
  }, []);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-6 p-8">
        <h1 className="text-4xl font-bold text-foreground">Fusion Starter</h1>
        <p className="text-lg text-muted-foreground">
          A production-ready full-stack React application
        </p>

        <div className="space-y-4">
          <button
            onClick={fetchDemo}
            disabled={loading}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50"
          >
            {loading ? "Loading..." : "Test API Connection"}
          </button>

          {demoData && (
            <div className="p-4 bg-card rounded-md border">
              <p className="text-sm text-muted-foreground">API Response:</p>
              <p className="font-medium">{demoData.message}</p>
              <p className="text-xs text-muted-foreground">
                {demoData.timestamp}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Index;
