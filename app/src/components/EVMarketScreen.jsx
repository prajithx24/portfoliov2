import { useState } from "react";
import { ArrowUpRight, Code } from "lucide-react";
import markets from "../data/ev-market-screen.json";

const repository = "https://github.com/prajithx24/ev-two-wheeler-market-screen";
const evidence = repository + "/blob/main/docs/verification.md";
const vahan = "https://analytics.parivahan.gov.in/analytics/publicdashboard/vahan";

const scenarios = {
    balanced: { name: "Balanced", weights: [40, 35, 25] },
    volume_first: { name: "Volume first", weights: [60, 25, 15] },
    adoption_first: { name: "Adoption first", weights: [25, 55, 20] },
};

const count = new Intl.NumberFormat("en-IN");
const percent = new Intl.NumberFormat("en-IN", {
    style: "percent",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
});
const share = ({ registrations, total }) => registrations / total;
const gujaratRegistrations = count.format(markets.find((market) => market.name === "Gujarat").trend.at(-1).registrations);
const chartMaximum = 0.15;
const panel = "rounded-[1.75rem] border border-border-subtle bg-surface-elevated p-5 sm:p-8";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export default function EVMarketScreen({ id, open }) {
    const [scenario, setScenario] = useState("balanced");
    const [state, setState] = useState("Karnataka");
    if (!open) return <section id={id} hidden />;
    const selected = markets.find((market) => market.name === state);
    const ranking = [...markets].sort((a, b) => b.scores[scenario] - a.scores[scenario]);
    const [volumeWeight, shareWeight, growthWeight] = scenarios[scenario].weights;
    const latest = selected.trend.at(-1);
    const prior = selected.trend.at(-2);
    const growth = latest.registrations / prior.registrations - 1;

    return (
        <section id={id} hidden={!open} aria-labelledby="ev-project-heading"
            className="mt-8 border-t border-border pt-7 sm:mt-10 sm:pt-9">
            <h4 id="ev-project-heading" className="mb-4 text-[1.85rem] font-bold leading-tight tracking-tight sm:text-4xl">
                Where should an EV retailer pilot next?
            </h4>
            <p className="max-w-2xl text-base leading-relaxed text-text-secondary md:text-lg">
                I used Python and Power BI to compare 2023–2025 VAHAN registrations across four states and support an EV retailer's pilot-market shortlist.
                Karnataka led on adoption share (12.67%), while Maharashtra led on volume (216,176 registrations). Both rank in the top two across all three decision scenarios.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                <a href={repository} target="_blank" rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full bg-text-primary px-4 py-2 font-semibold text-surface ${focus}`}>
                    <Code aria-hidden="true" size={16} /> GitHub project
                </a>
                <a href={evidence} target="_blank" rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 rounded font-semibold text-text-secondary underline-offset-4 hover:underline ${focus}`}>
                    Data and verification <ArrowUpRight aria-hidden="true" size={14} />
                </a>
            </div>

            <div className="mt-9 grid gap-5 lg:grid-cols-2">
                <section className={panel} aria-labelledby="ev-rank-heading">
                    <h3 id="ev-rank-heading" className="text-xl font-semibold tracking-tight">2025 market ranking</h3>
                    <fieldset className="mt-4">
                        <legend className="mb-2 text-sm text-text-secondary">Scoring scenario</legend>
                        <div className="flex flex-wrap gap-2">
                            {Object.entries(scenarios).map(([key, choice]) => (
                                <label key={key} className="cursor-pointer">
                                    <input className="peer sr-only" type="radio" name="ev-score-scenario"
                                        value={key} checked={key === scenario} onChange={() => setScenario(key)} />
                                    <span className="block rounded-full border border-border px-3 py-1.5 text-sm font-semibold text-text-secondary peer-checked:border-text-primary peer-checked:bg-text-primary peer-checked:text-surface peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                                        {choice.name}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </fieldset>
                    <p className="mt-3 text-xs text-text-secondary" aria-live="polite">
                        {volumeWeight}% volume · {shareWeight}% electric share · {growthWeight}% volume growth
                    </p>
                    <ol className="mt-5 space-y-4">
                        {ranking.map((market, index) => {
                            const score = market.scores[scenario];
                            return (
                                <li key={market.name}>
                                    <div className="flex items-baseline justify-between gap-3 text-sm">
                                        <span className="font-medium">{index + 1}. {market.name}</span>
                                        <span className="shrink-0 tabular-nums text-text-secondary">{score.toFixed(1)} / 100</span>
                                    </div>
                                    <div className="mt-1.5 h-1.5 rounded-full bg-surface-muted" aria-hidden="true">
                                        <div className="h-full rounded-full bg-accent" style={{ width: `${score}%` }} />
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                    <p className="mt-5 border-t border-border-subtle pt-4 text-sm font-semibold" aria-live="polite">
                        Shortlist {ranking[0].name} and {ranking[1].name}.
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                        Gujarat scored 0 because it had the lowest electric volume, share, and growth of the four
                        states. It recorded {gujaratRegistrations} electric two-wheeler registrations in 2025.
                    </p>
                </section>

                <section className={panel} aria-labelledby="ev-trend-heading">
                    <h3 id="ev-trend-heading" className="text-xl font-semibold tracking-tight">State adoption trend</h3>
                    <label htmlFor="ev-state" className="mt-4 block text-sm text-text-secondary">State</label>
                    <select id="ev-state" value={state} onChange={(event) => setState(event.target.value)}
                        className={`mt-2 w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-text-primary ${focus}`}>
                        {markets.map((market) => <option key={market.name}>{market.name}</option>)}
                    </select>
                    <dl className="my-5 grid grid-cols-2 gap-4">
                        <div>
                            <dt className="text-xs text-text-secondary">2025 electric registrations</dt>
                            <dd className="text-xl font-semibold tabular-nums">{count.format(latest.registrations)}</dd>
                        </div>
                        <div>
                            <dt className="text-xs text-text-secondary">2025 volume growth</dt>
                            <dd className="text-xl font-semibold tabular-nums">{growth > 0 ? "+" : ""}{percent.format(growth)}</dd>
                        </div>
                    </dl>
                    <p className="mb-3 text-xs text-text-secondary">Electric share of all two-wheeler registrations</p>
                    <ul className="space-y-3" aria-label={`${state} electric registration share`}>
                        {selected.trend.map((year) => (
                            <li key={year.year} className="grid grid-cols-[2.6rem_1fr_3.8rem] items-center gap-2 text-sm">
                                <span className="text-text-secondary">{year.year}</span>
                                <div className="h-2 rounded-full bg-surface-muted" aria-hidden="true">
                                    <div className="h-full rounded-full bg-accent"
                                        style={{ width: `${share(year) / chartMaximum * 100}%` }} />
                                </div>
                                <span className="text-right font-semibold tabular-nums">{percent.format(share(year))}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-xs text-text-secondary">Bars use the same 0% to 15% scale for each state.</p>
                </section>
            </div>

            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-text-secondary">
                The 0–100 score compares electric volume, adoption share and growth across the selected states, so stakeholders can test alternative priorities. The recommendation is to advance Karnataka and Maharashtra to city-level diligence on
                dealer coverage, competition, service capacity and unit economics. Registration data were captured from the Ministry of Road Transport
                &amp; Highways dashboard on 16 December 2026.{" "}
                <a href={vahan} target="_blank" rel="noopener noreferrer" className={`rounded underline underline-offset-4 ${focus}`}>
                    VAHAN dashboard
                </a>
            </p>
        </section>
    );
}
