# 💳 paygate-sdk

> Gate any Express API route behind a USDC crypto micropayment — one line of code.

Built on the [x402 protocol](https://github.com/coinbase/x402) by Coinbase. When a client hits a protected route without payment, they get an HTTP `402 Payment Required` with structured requirements. x402-compatible clients (AI agents, wallets) pay automatically and retry.

---

## ✨ Features

- **One-line setup** — wrap any Express route, done
- **x402 compatible** — works with Coinbase CDP, AI agents, and any x402 client
- **Replay protection** — nonce tracking prevents double-spending
- **Multi-route pricing** — set different prices per endpoint
- **TypeScript-first** — full types included

---

## 📦 Installation

```bash
npm install paygate-sdk
```

---

## 🚀 Quick Start

```typescript
import express from "express";
import { paygate } from "paygate-sdk";

const app = express();

app.get(
  "/api/report",
  paygate({
    amount: "0.01",        // $0.01 USDC per request
    payTo: "0xYourWallet",
    description: "Daily market report",
  }),
  (req, res) => {
    res.json({ data: "Your premium data here" });
  }
);

app.listen(3000);
```

When called without a valid payment header, the client receives:

```json
{
  "error": "Payment Required",
  "x402Version": 1,
  "accepts": [{
    "scheme": "exact",
    "network": "base",
    "maxAmountRequired": "0.01",
    "asset": "usdc",
    "payTo": "0xYourWallet",
    "resource": "/api/report"
  }]
}
```

---

## ⚙️ Options

| Option | Type | Default | Description |
|---|---|---|---|
| `amount` | `string` | required | USDC amount per request, e.g. `"0.01"` |
| `payTo` | `string` | required | Your wallet address |
| `network` | `string` | `"base"` | Target chain |
| `asset` | `string` | `"usdc"` | Payment token |
| `description` | `string` | — | Shown to the payer |

---

## 🗂️ Multiple routes with different prices

```typescript
import { createRouter } from "paygate-sdk";

const router = createRouter({
  "GET /summary":  { amount: "0.001", payTo: "0xWallet" },
  "GET /full":     { amount: "0.05",  payTo: "0xWallet" },
  "POST /analyze": { amount: "0.10",  payTo: "0xWallet" },
});

app.use("/api", router);
```

---

## 🔍 How it works

```
1. Request arrives — no x-payment header
        ↓
2. Server returns 402 + payment requirements JSON
        ↓
3. Client signs EIP-3009 authorization with their wallet
        ↓
4. Client retries with x-payment header (base64 encoded)
        ↓
5. Middleware verifies amount, recipient, expiry + nonce
        ↓
6. Valid → request proceeds to your handler
```

---

## 📁 Project structure

```
paygate-sdk/
├── src/
│   ├── index.ts        — exports
│   ├── middleware.ts   — core paygate() function
│   └── router.ts       — createRouter() helper
├── examples/
│   └── basic-server.ts
└── package.json
```

---

## 📄 License

MIT
