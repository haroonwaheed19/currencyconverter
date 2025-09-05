# 🌍 Currency Converter

A modern and responsive **Currency Converter** built with **Next.js 13+, React, TypeScript, and Tailwind CSS**. This app fetches real-time exchange rates from a free currency API and provides an intuitive interface to convert amounts between world currencies.

---

## ✨ Features

* 🔄 **Real-time conversion** using [Exchange Currency API]
* 📊 **Swap functionality** to instantly reverse source and target currencies
* 🧩 **Reusable InputBox component** with amount input and currency dropdown
* ⚡ **Custom React hook (`useCurrencyInfo`)** for fetching live rates
* 📱 **Responsive UI** with large inputs on medium/large devices
* 🎨 **Glassmorphism card design** with gradient dark background
* 🛠️ Built with **Next.js 13+, TypeScript, and Tailwind CSS**

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

* [Node.js](https://nodejs.org/) (v18 or later)
* npm, yarn, or pnpm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/haroonwaheed19/currencyconverter.git
   cd currencyconverter
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

---

## 🛠️ Tech Stack

* **Framework**: [Next.js 13+](https://nextjs.org/)
* **Language**: [TypeScript](https://www.typescriptlang.org/)
* **Styling**: [Tailwind CSS](https://tailwindcss.com/)
* **API**: [Exchange Currency API]

---

## 📂 Project Structure

```bash
.
├── components/        # Reusable UI components (InputBox, etc.)
├── hooks/             # Custom React hooks (useCurrencyInfo)
├── app/               # Next.js pages & layout
├── public/            # Static assets
├── styles/            # Global styles
└── README.md
```

---

## 🔮 Future Improvements

* Add support for historical exchange rates
* Implement charts for currency trends
* Multi-language support
* Offline caching of last fetched rates
