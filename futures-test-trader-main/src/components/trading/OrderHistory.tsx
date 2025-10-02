import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Clock } from "lucide-react";

const OrderHistory = () => {
  const orders = [
    {
      id: "1",
      symbol: "BTCUSDT",
      side: "BUY",
      type: "LIMIT",
      price: 43200.00,
      quantity: 0.125,
      filled: 0.125,
      status: "FILLED",
      time: "2025-10-02 14:32:15",
    },
    {
      id: "2",
      symbol: "ETHUSDT",
      side: "SELL",
      type: "MARKET",
      price: 2250.50,
      quantity: 1.5,
      filled: 1.5,
      status: "FILLED",
      time: "2025-10-02 13:15:42",
    },
    {
      id: "3",
      symbol: "BTCUSDT",
      side: "BUY",
      type: "LIMIT",
      price: 43150.00,
      quantity: 0.25,
      filled: 0.15,
      status: "PARTIAL",
      time: "2025-10-02 12:45:30",
    },
    {
      id: "4",
      symbol: "SOLUSDT",
      side: "BUY",
      type: "LIMIT",
      price: 95.00,
      quantity: 10,
      filled: 0,
      status: "CANCELLED",
      time: "2025-10-02 11:20:18",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "FILLED":
        return <CheckCircle2 className="w-4 h-4 text-success" />;
      case "CANCELLED":
        return <XCircle className="w-4 h-4 text-destructive" />;
      default:
        return <Clock className="w-4 h-4 text-chart-3" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "FILLED":
        return "bg-success/10 text-success border-success/20";
      case "CANCELLED":
        return "bg-destructive/10 text-destructive border-destructive/20";
      default:
        return "bg-chart-3/10 text-chart-3 border-chart-3/20";
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Recent Orders</h3>
      </div>

      <div className="space-y-2">
        {/* Header */}
        <div className="grid grid-cols-7 gap-4 text-xs text-muted-foreground font-medium px-4 py-2">
          <div>Symbol</div>
          <div>Type</div>
          <div>Side</div>
          <div className="text-right">Price</div>
          <div className="text-right">Quantity</div>
          <div className="text-right">Filled</div>
          <div className="text-right">Status</div>
        </div>

        {/* Orders */}
        {orders.map((order) => (
          <div
            key={order.id}
            className="grid grid-cols-7 gap-4 items-center px-4 py-3 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <div className="font-medium">{order.symbol}</div>
            <div className="text-sm text-muted-foreground">{order.type}</div>
            <div>
              <Badge
                variant="outline"
                className={order.side === "BUY" ? "bg-success/10 text-success border-success/20" : "bg-destructive/10 text-destructive border-destructive/20"}
              >
                {order.side}
              </Badge>
            </div>
            <div className="text-right font-mono text-sm">${order.price.toFixed(2)}</div>
            <div className="text-right text-sm">{order.quantity}</div>
            <div className="text-right text-sm">{order.filled}</div>
            <div className="flex items-center justify-end gap-2">
              {getStatusIcon(order.status)}
              <Badge variant="outline" className={getStatusColor(order.status)}>
                {order.status}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistory;
