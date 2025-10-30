import { useState } from "react";
import { Shield, Scan } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface UrlScannerProps {
  onScan: (url: string) => void;
  isScanning: boolean;
}

const UrlScanner = ({ onScan, isScanning }: UrlScannerProps) => {
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onScan(url.trim());
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative backdrop-blur-xl bg-card/50 border border-primary/20 rounded-2xl p-8 shadow-2xl">
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 animate-glow-pulse" />
        
        <div className="relative">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-primary/20 border border-primary/30">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Scan URL</h2>
              <p className="text-sm text-muted-foreground">Enter a URL to check for phishing threats</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Input
                type="url"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                disabled={isScanning}
                className="h-14 px-6 text-lg bg-background/50 border-primary/30 focus-visible:ring-primary focus-visible:border-primary transition-all"
              />
              {isScanning && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="h-full w-1 bg-primary/50 animate-scan-line" />
                </div>
              )}
            </div>

            <Button
              type="submit"
              disabled={isScanning || !url.trim()}
              className="w-full h-14 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-primary/50 transition-all"
            >
              {isScanning ? (
                <>
                  <Scan className="w-5 h-5 mr-2 animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <Scan className="w-5 h-5 mr-2" />
                  Scan Now
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UrlScanner;
