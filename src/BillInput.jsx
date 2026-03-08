import "./index.css";

export default function BillInput({ bill, onSetBill }) {
  return (
    <div className="select">
      <label>How much was the bill</label>
      <input
        type="text"
        placeholder="Bill value"
        value={bill}
        onChange={(e) => onSetBill(Number(e.target.value))}
      />
    </div>
  );
}
