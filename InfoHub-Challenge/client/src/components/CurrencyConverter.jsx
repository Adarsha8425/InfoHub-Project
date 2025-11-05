import { useState } from "react";
import axios from "axios";

function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [data, setData] = useState(null);

  const handleConvert = () => {
    axios.get(`/api/currency?amount=${amount}`)
      .then(res => setData(res.data))
      .catch(() => alert("Conversion failed"));
  };

  return (
    <div>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="border px-2 py-1 rounded mr-2"
      />
      <button className="btn" onClick={handleConvert}>Convert</button>

      {data && (
        <div className="mt-4">
          <p>🇮🇳 {data.inr} INR = 💵 {data.usd} USD</p>
          <p>🇮🇳 {data.inr} INR = 💶 {data.eur} EUR</p>
        </div>
      )}
    </div>
  );
}

export default CurrencyConverter;
