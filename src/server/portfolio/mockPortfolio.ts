import type { PortfolioSnapshot, TokenHolding } from "../types";
import { getRiskLevel, scorePortfolioRisk, scoreTokenRisk } from "./riskScoring";

const baseHoldings: Omit<TokenHolding, "riskScore" | "riskLevel">[] = [
  {
    tokenAddress: "0x0000000000000000000000000000000000000a11",
    symbol: "GOAT",
    name: "GOAT Network",
    balance: 1240,
    priceUsd: 0.42,
    valueUsd: 520.8,
    allocationPercent: 36,
    signals: {
      whaleSellRisk: 18,
      liquidityRisk: 24,
      sentimentRisk: 22,
      holderConcentrationRisk: 28,
      portfolioExposureRisk: 36,
    },
  },
  {
    tokenAddress: "0x0000000000000000000000000000000000000b22",
    symbol: "USDC",
    name: "USD Coin",
    balance: 318,
    priceUsd: 1,
    valueUsd: 318,
    allocationPercent: 22,
    signals: {
      whaleSellRisk: 4,
      liquidityRisk: 3,
      sentimentRisk: 5,
      holderConcentrationRisk: 8,
      portfolioExposureRisk: 22,
    },
  },
  {
    tokenAddress: "0x0000000000000000000000000000000000000c33",
    symbol: "MEME",
    name: "Meme Reactor",
    balance: 210000,
    priceUsd: 0.0029,
    valueUsd: 609,
    allocationPercent: 42,
    signals: {
      whaleSellRisk: 93,
      liquidityRisk: 84,
      sentimentRisk: 79,
      holderConcentrationRisk: 88,
      portfolioExposureRisk: 91,
    },
  },
];

export function getMockPortfolio(walletAddress = "0xDemoWallet"): PortfolioSnapshot {
  const holdings = baseHoldings.map((holding) => {
    const riskScore = scoreTokenRisk(holding.signals);

    return {
      ...holding,
      riskScore,
      riskLevel: getRiskLevel(riskScore),
    };
  });

  return {
    walletAddress,
    totalValueUsd: holdings.reduce((sum, holding) => sum + holding.valueUsd, 0),
    riskScore: scorePortfolioRisk(holdings),
    createdAt: new Date().toISOString(),
    holdings,
  };
}
