import { useState } from "react";

function Converter({ rates }) {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("BRL");
  const [result, setResult] = useState(null);

  function convert() {
    if (rates[from] && rates[to]) {
      const valueInBRL = from === "BRL" ? amount : amount * rates[from];
      const finalValue = to === "BRL" ? valueInBRL : valueInBRL / rates[to];
      setResult(finalValue.toFixed(2));
    }
  }

  return (
    <div>
      <h2>Conversor de Moedas</h2>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select value={from} onChange={(e) => setFrom(e.target.value)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="BRL">BRL</option>
      </select>
      <span> ➝ </span>
      <select value={to} onChange={(e) => setTo(e.target.value)}>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="BRL">BRL</option>
      </select>
      <button onClick={convert}>Converter</button>

      {result && <p>Resultado: {result} {to}</p>}
    </div>
  );
}

export default Converter;
