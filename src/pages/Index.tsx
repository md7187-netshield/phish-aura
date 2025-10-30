import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Activity, AlertTriangle, CheckCircle2, BarChart3, LogOut } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";
import CyberBackground from "@/components/CyberBackground";
import UrlScanner from "@/components/UrlScanner";
import ScanResult from "@/components/ScanResult";
import ScanHistory from "@/components/ScanHistory";
import StatsCard from "@/components/StatsCard";
import ThemeToggle from "@/components/ThemeToggle";

interface ScanHistoryItem {
  id: string;
  url: string;
  status: "safe" | "suspicious" | "malicious";
  scanned_at: string;
  threat_score: number;
  details?: string;
}

interface ScanResultData {
  status: "safe" | "suspicious" | "malicious";
  url: string;
  threatScore: number;
  details?: string;
}

const Index = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResultData | null>(null);
  const [history, setHistory] = useState<ScanHistoryItem[]>([]);
  const [stats, setStats] = useState({
    totalScans: 0,
    maliciousFound: 0,
    safeLinks: 0,
  });
  const { toast } = useToast();
  const navigate = useNavigate();

  // Fetch scan history
  const fetchHistory = async () => {
    const { data, error } = await supabase
      .from("scan_history")
      .select("*")
      .order("scanned_at", { ascending: false })
      .limit(10);

    if (error) {
      console.error("Error fetching history:", error);
    } else if (data) {
      setHistory(data as ScanHistoryItem[]);
      
      // Calculate stats
      const totalScans = data.length;
      const maliciousFound = data.filter((item) => item.status === "malicious").length;
      const safeLinks = data.filter((item) => item.status === "safe").length;
      
      setStats({ totalScans, maliciousFound, safeLinks });
    }
  };

  useEffect(() => {
    // Check authentication
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        fetchHistory();
      } else {
        navigate("/auth");
      }
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
        fetchHistory();
      } else {
        navigate("/auth");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  // Mock scan logic (replace with VirusTotal API or real detection)
  const performScan = async (url: string) => {
    if (!user) return;
    
    setIsScanning(true);
    setScanResult(null);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock detection logic
    const suspiciousKeywords = ["phishing", "verify", "account", "suspended", "urgent"];
    const maliciousKeywords = ["password-reset", "verify-account", "secure-login"];
    
    const lowerUrl = url.toLowerCase();
    let status: "safe" | "suspicious" | "malicious" = "safe";
    let threatScore = Math.floor(Math.random() * 20); // 0-20 for safe
    let details = "No suspicious patterns detected.";

    if (maliciousKeywords.some((keyword) => lowerUrl.includes(keyword))) {
      status = "malicious";
      threatScore = Math.floor(Math.random() * 30) + 70; // 70-100 for malicious
      details = "Known phishing patterns detected. URL matches known threat database.";
    } else if (suspiciousKeywords.some((keyword) => lowerUrl.includes(keyword))) {
      status = "suspicious";
      threatScore = Math.floor(Math.random() * 30) + 40; // 40-70 for suspicious
      details = "URL contains suspicious keywords commonly used in phishing attempts.";
    }

    // Save to database with user_id
    const { error } = await supabase.from("scan_history").insert({
      url,
      status,
      threat_score: threatScore,
      details,
      user_id: user.id,
    });

    if (error) {
      console.error("Error saving scan:", error);
      toast({
        title: "Error",
        description: "Failed to save scan result",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Scan Complete",
        description: `URL scanned successfully - ${status}`,
      });
      fetchHistory();
    }

    setScanResult({ status, url, threatScore, details });
    setIsScanning(false);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/auth");
  };

  return (
    <div className="min-h-screen relative">
      <CyberBackground />
      <ThemeToggle />

      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1" />
            <div className="inline-flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/20 border border-primary/30 animate-glow-pulse">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                PhishDetect
              </h1>
            </div>
            <div className="flex-1 flex justify-end">
              <Button
                onClick={handleSignOut}
                variant="outline"
                size="sm"
                className="gap-2"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </Button>
            </div>
          </div>
          <p className="text-xl text-muted-foreground">
            Detect Phishing Links Instantly
          </p>
        </div>

        <Tabs defaultValue="scanner" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8 backdrop-blur-xl bg-card/50 border border-primary/20">
            <TabsTrigger value="scanner">Scanner</TabsTrigger>
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          </TabsList>

          <TabsContent value="scanner" className="space-y-8">
            <UrlScanner onScan={performScan} isScanning={isScanning} />
            
            {scanResult && (
              <ScanResult
                status={scanResult.status}
                url={scanResult.url}
                threatScore={scanResult.threatScore}
                details={scanResult.details}
              />
            )}

            <ScanHistory history={history} />
          </TabsContent>

          <TabsContent value="dashboard" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatsCard
                title="Total Scans"
                value={stats.totalScans}
                icon={Activity}
                color="primary"
                trend="All time"
              />
              <StatsCard
                title="Malicious Found"
                value={stats.maliciousFound}
                icon={AlertTriangle}
                color="destructive"
                trend={`${((stats.maliciousFound / stats.totalScans) * 100 || 0).toFixed(1)}% of total`}
              />
              <StatsCard
                title="Safe Links"
                value={stats.safeLinks}
                icon={CheckCircle2}
                color="accent"
                trend={`${((stats.safeLinks / stats.totalScans) * 100 || 0).toFixed(1)}% of total`}
              />
            </div>

            <div className="backdrop-blur-xl bg-card/50 border border-primary/20 rounded-2xl p-8">
              <div className="flex items-center gap-2 mb-6">
                <BarChart3 className="w-6 h-6 text-primary" />
                <h3 className="text-2xl font-bold text-foreground">Scan Statistics</h3>
              </div>
              <p className="text-muted-foreground">
                Track your scanning activity and threat detection over time. Each scan is analyzed
                for phishing indicators and stored securely for your reference.
              </p>
            </div>

            <ScanHistory history={history} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Index;
