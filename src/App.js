// `https://api.frankfurter.app/latest?amount=100&from=EUR&to=USD`

import { useEffect, useState } from "react";

export default function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [result, setResult] = useState(undefined);
  useEffect(() => {
    if (from === to) {
      setResult("Source and target currencies must be different");
      return;
    }
    async function getConvertApi() {
      const res = await fetch(
        `https://api.frankfurter.app/latest?amount=${amount}&from=${from}&to=${to}`
      );
      const data = await res.json();

      setResult(data.rates[to]);
    }
    getConvertApi();
  }, [amount, from, to]);
  return (
    <div>
      <input
        type="text"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />
      <Select typ={from} settyp={setFrom}></Select>
      <Select typ={to} settyp={setTo}></Select>
      <p>{result}</p>
    </div>
  );
}
function Select({ typ, settyp }) {
  return (
    <select onChange={(e) => settyp(e.target.value)} value={typ}>
      <option value="USD">USD</option>
      <option value="EUR">EUR</option>
      <option value="CAD">CAD</option>
      <option value="INR">INR</option>
    </select>
  );
}
