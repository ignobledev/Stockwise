// Shows quantity against the reorder level: red = at or below, amber = close, green = healthy
export default function StockBar({ quantity, reorderLevel }) {
  const level = Math.max(Number(reorderLevel) || 1, 1);
  const pct = Math.min((quantity / (level * 3)) * 100, 100);
  const tone = quantity <= level ? "low" : quantity <= level * 1.5 ? "near" : "ok";
  return (
    <div className="stockbar" title={`Reorder at ${level}`}>
      <span className="qty">{quantity}</span>
      <div className="track">
        <div className={`fill ${tone}`} style={{ width: `${pct}%` }} />
        <i style={{ left: `${100 / 3}%` }} />
      </div>
    </div>
  );
}
