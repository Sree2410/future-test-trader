import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TradingPanel from "@/components/trading/TradingPanel";
import OrderBook from "@/components/trading/OrderBook";
import BalanceCard from "@/components/trading/BalanceCard";
import OrderHistory from "@/components/trading/OrderHistory";
import { TrendingUp } from "lucide-react";

const Index = () => {
  const [balance] = useState({
    total: 10000,
    available: 8500,
    locked: 1500,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-chart-3 bg-clip-text text-transparent">
                Trading Dashboard
              </h1>
              <p className="text-sm text-muted-foreground">Binance Futures Testnet</p>
            </div>
          </div>
          <BalanceCard balance={balance} />
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Trading Panel */}
          <div className="lg:col-span-2">
            <Card className="p-6 backdrop-blur-sm bg-card/50 border-border/50">
              <TradingPanel />
            </Card>
          </div>

          {/* Order Book */}
          <div>
            <Card className="p-6 backdrop-blur-sm bg-card/50 border-border/50">
              <OrderBook />
            </Card>
          </div>
        </div>

        {/* Order History */}
        <Card className="p-6 backdrop-blur-sm bg-card/50 border-border/50">
          <Tabs defaultValue="orders" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="orders">Order History</TabsTrigger>
              <TabsTrigger value="positions">Positions</TabsTrigger>
            </TabsList>
            <TabsContent value="orders" className="mt-6">
              <OrderHistory />
            </TabsContent>
            <TabsContent value="positions" className="mt-6">
              <div className="text-center py-12 text-muted-foreground">
                No open positions
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
};

export default Index;
