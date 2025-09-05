import { useEffect, useState } from "react";

export default function useCurrencyInfo(currency: string) {
  const [data, setData] = useState({});
  useEffect(() => {
    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
    )
      .then((res) => {
        return res.json();
      })
      .then((res) => {
        setData(res[currency.toLowerCase()]);
      });
  }, [currency]);
  return data as { [key: string]: number };
}
