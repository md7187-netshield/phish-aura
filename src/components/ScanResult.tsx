import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ScanResultProps {
  status: "safe" | "suspicious" | "malicious";
  url: string;
  threatScore: number;
  details?: string;
}

const ScanResult = ({ status, url, threatScore, details }: ScanResultProps) => {
  const statusConfig = {
    safe: {
      icon: CheckCircle2,
      color: "text-accent",
      bgColor: "bg-accent/10",
      borderColor: "border-accent/30",
      title: "Safe",
      description: "No threats detected",
    },
    suspicious: {
      icon: AlertTriangle,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      borderColor: "border-secondary/30",
      title: "Suspicious",
      description: "Potential phishing indicators found",
    },
    malicious: {
      icon: XCircle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      borderColor: "border-destructive/30",
      title: "Malicious",
      description: "Known phishing site detected",
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <Card className={`w-full max-w-2xl mx-auto p-6 backdrop-blur-xl bg-card/50 border ${config.borderColor} animate-fade-in`}>
      <div className="flex items-start gap-4">
        <div className={`p-4 rounded-xl ${config.bgColor} ${config.borderColor} border animate-glow-pulse`}>
          <Icon className={`w-8 h-8 ${config.color}`} />
        </div>
        
        <div className="flex-1">
          <h3 className={`text-2xl font-bold ${config.color} mb-1`}>{config.title}</h3>
          <p className="text-muted-foreground mb-3">{config.description}</p>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-foreground">URL:</span>
              <span className="text-sm text-muted-foreground truncate">{url}</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-foreground">Threat Score:</span>
              <div className="flex-1 h-2 bg-background rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    status === "safe" ? "bg-accent" : status === "suspicious" ? "bg-secondary" : "bg-destructive"
                  }`}
                  style={{ width: `${threatScore}%` }}
                />
              </div>
              <span className="text-sm font-bold text-foreground">{threatScore}%</span>
            </div>
            
            {details && (
              <div className="mt-4 p-3 rounded-lg bg-background/50 border border-border">
                <p className="text-sm text-muted-foreground">{details}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ScanResult;
