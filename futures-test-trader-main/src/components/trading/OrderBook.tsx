import { Badge } from "@/components/ui/badge";

const OrderBook = () => {
  const asks = [
    { price: 43250.50, amount: 0.125, total: 5406.31 },
    { price: 43245.25, amount: 0.342, total: 14790.28 },
    { price: 43240.00, amount: 0.891, total: 38526.84 },
    { price: 43235.75, amount: 1.245, total: 53828.51 },
    { price: 43230.25, amount: 0.567, total: 24511.55 },
  ];

  const bids = [
    { price: 43225.00, amount: 0.234, total: 10114.65 },
    { price: 43220.75, amount: 0.678, total: 29303.67 },
    { price: 43215.50, amount: 1.123, total: 48531.01 },
    { price: 43210.25, amount: 0.456, total: 19703.87 },
    { price: 43205.00, amount: 0.789, total: 34088.75 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Order Book</h3>
        <Badge variant="outline" className="text-xs">BTC/USDT</Badge>
      </div>

      <div className="space-y-2">
        {/* Header */}
        <div className="grid grid-cols-3 text-xs text-muted-foreground font-medium px-2">
          <div>Price (USDT)</div>
          <div className="text-right">Amount (BTC)</div>
          <div className="text-right">Total</div>
        </div>

        {/* Asks (Sells) */}
        <div className="space-y-1">
          {asks.reverse().map((ask, i) => (
            <div
              key={i}
              className="grid grid-cols-3 text-sm px-2 py-1 rounded hover:bg-destructive/10 cursor-pointer relative overflow-hidden"
            >
              <div
                className="absolute inset-y-0 right-0 bg-destructive/10"
                style={{ width: `${(ask.total / 60000) * 100}%` }}
              />
              <div className="text-destructive font-medium relative z-10">{ask.price.toFixed(2)}</div>
              <div className="text-right relative z-10">{ask.amount.toFixed(3)}</div>
              <div className="text-right text-muted-foreground relative z-10">{ask.total.toFixed(2)}</div>
            </div>
          ))}
        </div>

        {/* Current Price */}
        <div className="py-3 px-2 bg-success/10 rounded-lg border border-success/20">
          <div className="text-2xl font-bold text-success">43,227.50</div>
          <div className="text-xs text-muted-foreground">≈ $43,227.50</div>
        </div>

        {/* Bids (Buys) */}
        <div className="space-y-1">
          {bids.map((bid, i) => (
            <div
              key={i}
              className="grid grid-cols-3 text-sm px-2 py-1 rounded hover:bg-success/10 cursor-pointer relative overflow-hidden"
            >
              <div
                className="absolute inset-y-0 right-0 bg-success/10"
                style={{ width: `${(bid.total / 60000) * 100}%` }}
              />
              <div className="text-success font-medium relative z-10">{bid.price.toFixed(2)}</div>
              <div className="text-right relative z-10">{bid.amount.toFixed(3)}</div>
              <div className="text-right text-muted-foreground relative z-10">{bid.total.toFixed(2)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderBook;
