import express from "express";
import { paygate, PaygateRequest } from "../src";

const app = express();
const WALLET = "0xYourWalletAddress";

// Free endpoint
app.get("/", (_req, res) => {
  res.json({ message: "paygate-sdk demo", docs: "/api/report (costs $0.01 USDC)" });
});

// Paid endpoint — $0.01 per request
app.get(
  "/api/report",
  paygate({ amount: "0.01", payTo: WALLET, description: "Daily market report" }),
  (req: PaygateRequest, res) => {
    res.json({
      data: { price: 3241.55, change24h: "+2.3%" },
      paidBy: req.payment?.sender,
    });
  }
);

// More expensive endpoint
app.post(
  "/api/analyze",
  paygate({ amount: "0.10", payTo: WALLET, description: "Deep AI analysis" }),
  (req: PaygateRequest, res) => {
    res.json({ analysis: "...", paidBy: req.payment?.sender });
  }
);

app.listen(3000, () => {
  console.log("Server running → http://localhost:3000");
});
