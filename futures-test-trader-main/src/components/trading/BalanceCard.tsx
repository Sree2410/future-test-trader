import { Card } from "@/components/ui/card";
import { Wallet } from "lucide-react";

interface BalanceCardProps {
  balance: {
    total: number;
    available: number;
    locked: number;
  };
}

const BalanceCard = ({ balance }: BalanceCardProps) => {
  return (
    <Card className="p-4 backdrop-blur-sm bg-card/50 border-border/50">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Wallet className="w-5 h-5 text-primary" />
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Total Balance</p>
          <p className="text-2xl font-bold">${balance.total.toLocaleString()}</p>
          <div className="flex gap-4 text-xs">
            <div>
              <span className="text-muted-foreground">Available: </span>
              <span className="font-medium text-success">${balance.available.toLocaleString()}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Locked: </span>
              <span className="font-medium">${balance.locked.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default BalanceCard;
