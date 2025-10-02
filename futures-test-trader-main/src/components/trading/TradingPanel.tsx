import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { TrendingUp, TrendingDown } from "lucide-react";

const TradingPanel = () => {
  const [orderType, setOrderType] = useState("limit");
  const [symbol, setSymbol] = useState("BTCUSDT");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const handleOrder = (side: "buy" | "sell") => {
    if (!quantity || (orderType === "limit" && !price)) {
      toast.error("Please fill in all required fields");
      return;
    }

    const orderDetails = {
      symbol,
      side: side.toUpperCase(),
      type: orderType.toUpperCase(),
      quantity,
      ...(orderType === "limit" && { price }),
    };

    console.log("Order placed:", orderDetails);
    
    toast.success(
      `${side.toUpperCase()} order placed successfully`,
      {
        description: `${quantity} ${symbol} @ ${orderType === "market" ? "Market Price" : price}`,
      }
    );

    setQuantity("");
    setPrice("");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Place Order</h2>
        <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-muted">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-sm font-medium">Connected</span>
        </div>
      </div>

      <div className="space-y-4">
        {/* Symbol Selection */}
        <div className="space-y-2">
          <Label>Trading Pair</Label>
          <Select value={symbol} onValueChange={setSymbol}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="BTCUSDT">BTC/USDT</SelectItem>
              <SelectItem value="ETHUSDT">ETH/USDT</SelectItem>
              <SelectItem value="BNBUSDT">BNB/USDT</SelectItem>
              <SelectItem value="SOLUSDT">SOL/USDT</SelectItem>
              <SelectItem value="ADAUSDT">ADA/USDT</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Order Type */}
        <div className="space-y-2">
          <Label>Order Type</Label>
          <Select value={orderType} onValueChange={setOrderType}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="market">Market</SelectItem>
              <SelectItem value="limit">Limit</SelectItem>
              <SelectItem value="stop-limit">Stop-Limit</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Price Input (for limit orders) */}
        {orderType !== "market" && (
          <div className="space-y-2">
            <Label>Price (USDT)</Label>
            <Input
              type="number"
              placeholder="0.00"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
        )}

        {/* Quantity Input */}
        <div className="space-y-2">
          <Label>Quantity</Label>
          <Input
            type="number"
            placeholder="0.00"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </div>

        {/* Buy/Sell Buttons */}
        <Tabs defaultValue="buy" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="buy" className="data-[state=active]:bg-success data-[state=active]:text-success-foreground">
              Buy / Long
            </TabsTrigger>
            <TabsTrigger value="sell" className="data-[state=active]:bg-destructive data-[state=active]:text-destructive-foreground">
              Sell / Short
            </TabsTrigger>
          </TabsList>
          <TabsContent value="buy" className="mt-4">
            <Button
              onClick={() => handleOrder("buy")}
              className="w-full bg-success hover:bg-success/90 text-success-foreground"
              size="lg"
            >
              <TrendingUp className="w-5 h-5 mr-2" />
              Buy {symbol}
            </Button>
          </TabsContent>
          <TabsContent value="sell" className="mt-4">
            <Button
              onClick={() => handleOrder("sell")}
              className="w-full bg-destructive hover:bg-destructive/90"
              size="lg"
            >
              <TrendingDown className="w-5 h-5 mr-2" />
              Sell {symbol}
            </Button>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default TradingPanel;
