"use client";

import { useEffect, useState } from "react";
import { useAccount } from "wagmi";
import type { PortfolioSnapshot } from "@/server/types";
import { AgentTimeline } from "@/components/AgentTimeline";
import { AlertCard } from "@/components/AlertCard";
import { PortfolioCard } from "@/components/PortfolioCard";
import { RiskScoreCard } from "@/components/RiskScoreCard";
import { TokenTable } from "@/components/TokenTable";
import { WalletConnectButton } from "@/components/WalletConnectButton";
import { shortAddress } from "@/lib/format";

const initialSteps = [
  {
    key: "observe" as const,
    label: "Observe",
    status: "complete" as const,
    detail: "Mock wallet holdings loaded for GOAT, USDC and MEME.",
  },
  {
    key: "analyze" as const,
    label: "Analyze",
    status: "complete" as const,
    detail: "MEME exposure is driving portfolio risk.",
  },
  {
    key: "decide" as const,
    label: "Decision",
    status: "pending" as const,
    detail: "Run the agent to prepare a protective action.",
  },
];

export function DashboardClient() {
  const { address, isConnected } = useAccount();
  const [portfolio, setPortfolio] = useState<PortfolioSnapshot | null>(null);

  useEffect(() => {
    const walletAddress = address ?? "0xDemoWallet";

    fetch(`/api/portfolio?walletAddress=${walletAddress}`)
      .then((response) => response.json())
      .then((data: PortfolioSnapshot) => setPortfolio(data));
  }, [address]);

  if (!portfolio) {
    return <div className="glass-panel rounded-[28px] p-8 text-white/56">Loading portfolio...</div>;
  }

  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <div className="text-sm uppercase tracking-[0.2em] text-[#d9a441]">Dashboard</div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Guardian command center</h1>
          <p className="mt-4 max-w-2xl text-white/52">
            Connected wallet: {isConnected ? shortAddress(address) : "demo mode until wallet connection"}.
          </p>
        </div>
        {!isConnected ? <WalletConnectButton /> : null}
      </section>

      <div className="grid gap-5 lg:grid-cols-[.95fr_1.05fr]">
        <PortfolioCard portfolio={portfolio} />
        <RiskScoreCard score={portfolio.riskScore} />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.3fr_.7fr]">
        <TokenTable holdings={portfolio.holdings} />
        <div className="space-y-5">
          <AlertCard />
          <AgentTimeline steps={initialSteps} />
        </div>
      </div>
    </div>
  );
}
