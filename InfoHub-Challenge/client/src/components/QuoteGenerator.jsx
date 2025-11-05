import { useState, useEffect } from "react";
import axios from "axios";

function QuoteGenerator() {
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("/api/quote")
      .then(res => {
        setQuote(res.data.quote);
        setLoading(false);
      })
      .catch(() => setQuote("Error fetching quote"));
  }, []);

  if (loading) return <p>Loading quote...</p>;
  return <p className="italic text-lg mt-4">"{quote}"</p>;
}

export default QuoteGenerator;
