"use client";
import { InputBox } from "./Components";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import { useState } from "react";

export default function Home() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("pkr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(Number(amount) || 0);
    setAmount(String(convertedAmount));
  };

  const convert = () => {
    setConvertedAmount((Number(amount) || 0) * (currencyInfo[to] ?? 0));
  };

  return (
    <div className="flex flex-col justify-center items-center w-full max-w-3xl mx-auto px-4 py-10 h-screen">
      <h1 className="text-white drop-shadow-lg text-center mb-10 text-3xl md:text-4xl font-bold tracking-wide">
        Currency Converter
      </h1>

      <div className="w-full">
        <div className="w-full max-w-2xl mx-auto border border-white/10
        rounded-2xl p-6 md:p-10  backdrop-blur-xl shadow-2xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
            className="space-y-6"
          >
            {/* From */}
            <InputBox
              label="From"
              amount={amount}
              currencyOptions={options}
              onCurrencyChange={(currency) => setFrom(currency)}
              selectCurrency={from}
              onAmountChange={(amount) => setAmount(amount)}
              className="mb-4"
            />

            {/* Swap */}
            <div className="flex justify-center">
              <button
                type="button"
                className="text-xl md:text-2xl border-2 border-white/30 rounded-full bg-blue-600 hover:bg-blue-700 transition-colors text-white px-6 py-2 shadow-lg"
                onClick={swap}
              >
                ⇅
              </button>
            </div>

            {/* To */}
            <InputBox
              label="To"
              amount={String(convertedAmount)}
              currencyOptions={options}
              onCurrencyChange={(currency) => setTo(currency)}
              selectCurrency={to}
              amountDisable
              className="mt-4"
            />

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 transition-all duration-200 text-white px-6 py-4 rounded-xl text-lg md:text-xl font-semibold shadow-lg"
            >
              Convert {from.toUpperCase()} → {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
