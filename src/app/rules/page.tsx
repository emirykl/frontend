import { AppShell } from "@/components/AppShell";
import { RuleForm } from "@/components/RuleForm";
import { getDefaultRules } from "@/server/rules/defaultRules";

export default function RulesPage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <section>
          <div className="text-sm uppercase tracking-[0.2em] text-[#d9a441]">Rules</div>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Protection limits</h1>
          <p className="mt-4 max-w-2xl text-white/52">
            Configure the guardrails the agent must respect before proposing protective actions.
          </p>
        </section>
        <RuleForm initialRules={getDefaultRules()} />
      </div>
    </AppShell>
  );
}
