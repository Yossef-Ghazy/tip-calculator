import "./index.css";

export default function Reset({ onReset }) {
  return (
    <button className="reset" onClick={() => onReset()}>
      Reset
    </button>
  );
}
