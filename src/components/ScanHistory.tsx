import { CheckCircle2, AlertTriangle, XCircle, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ScanHistoryItem {
  id: string;
  url: string;
  status: "safe" | "suspicious" | "malicious";
  scanned_at: string;
  threat_score: number;
}

interface ScanHistoryProps {
  history: ScanHistoryItem[];
}

const ScanHistory = ({ history }: ScanHistoryProps) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "safe":
        return <CheckCircle2 className="w-5 h-5 text-accent" />;
      case "suspicious":
        return <AlertTriangle className="w-5 h-5 text-secondary" />;
      case "malicious":
        return <XCircle className="w-5 h-5 text-destructive" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "safe":
        return "border-accent/30 bg-accent/5";
      case "suspicious":
        return "border-secondary/30 bg-secondary/5";
      case "malicious":
        return "border-destructive/30 bg-destructive/5";
      default:
        return "border-border";
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto backdrop-blur-xl bg-card/50 border border-primary/20 overflow-hidden">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          <h3 className="text-xl font-bold text-foreground">Scan History</h3>
        </div>
        <p className="text-sm text-muted-foreground mt-1">Recent phishing scans</p>
      </div>

      <ScrollArea className="h-[400px]">
        <div className="p-6 space-y-3">
          {history.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No scans yet. Start scanning URLs above.
            </div>
          ) : (
            history.map((item, index) => (
              <div
                key={item.id}
                className={`p-4 rounded-lg border ${getStatusColor(item.status)} animate-slide-in transition-all hover:bg-background/50`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">{getStatusIcon(item.status)}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{item.url}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span>{new Date(item.scanned_at).toLocaleString()}</span>
                      <span>•</span>
                      <span>Score: {item.threat_score}%</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </Card>
  );
};

export default ScanHistory;
