import React, { useId } from "react";

type InputBoxProps = {
  label: string;
  amount: string;
  onAmountChange?: (value: string) => void;
  onCurrencyChange?: (currency: string) => void;
  currencyOptions?: string[];
  selectCurrency?: string;
  amountDisable?: boolean;
  currencyDisable?: boolean;
  className?: string;
};

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}: InputBoxProps) {
  const amountInputId = useId();

  return (
    <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}>
      {/* Left side: Amount input */}
      <div className="w-full">
        <label htmlFor={amountInputId} className="text-black md:text-xl font-bold mb-2 inline-block">
          {label}
        </label>
        <input
          id={amountInputId}
          className="
            outline-none w-full bg-transparent 
            py-2 
            md:py-3 md:text-lg 
            text-black font-bold
        "
          type="number"
          placeholder="0"
          disabled={amountDisable}
          value={amount}
          onChange={(e) =>
            onAmountChange && onAmountChange((e.target.value))
          }
        />
      </div>

      {/* Right side: Currency selector */}
      <div className="w-full flex flex-wrap justify-end text-right">
        <p className="text-black font-bold md:text-lg mb-2 w-full">
          Currency Type</p>
        <select
          className="
    rounded-lg px-2 py-2 
    md:px-3 md:py-3 md:text-lg font-semibold
    bg-gray-100 text-black cursor-pointer outline-none
  "
          value={selectCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={currencyDisable}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
