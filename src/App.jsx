import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const STEPS = ["secure", "record", "reveal", "retrieve"];

function CodeBlock({ code }) {
  return (
    <SyntaxHighlighter
      language="python"
      style={oneDark}
      customStyle={{
        background: "#020617",        // slate-950, matches your cards
        border: "1px solid #1e293b",  // slate-800
        borderRadius: "0.5rem",
        padding: "1rem",
        margin: 0,
        fontSize: "0.95rem",
      }}
    >
      {code}
    </SyntaxHighlighter>
  );
}

export default function App() {
  const [step, setStep] = useState(0);
  const [value, setValue] = useState("");

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));
  const displayValue = value.trim() || "...";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-slate-900/60 border border-slate-800 rounded-2xl p-8 shadow-xl">
        {/* progress bar */}
        <div className="flex items-center gap-2 mb-6">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full ${i <= step ? "bg-amber-400" : "bg-slate-700"}`}
            />
          ))}
        </div>

        <p className="text-xs uppercase tracking-[0.2em] text-amber-300/80 mb-4">
          The Quiet Portfolio · Chapter 1 — The Bespoke Vault
        </p>

        {/* STATE 0 — THE ITCH */}
        {step === 0 && (
          <div className="space-y-4">
            <p className="text-lg leading-relaxed">
              Every operation begins with a single secured value. Before one asset moves, the vault
              needs a detail on record — and right now, it has nowhere to keep it.
            </p>
            <p className="text-slate-300">Name your operation:</p>
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="e.g. Aurelia"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>
        )}

        {/* STATE 1 — THE MOVE */}
        {step === 1 && (
          <div className="space-y-4">
            <p className="text-lg leading-relaxed">This is how the vault puts it on record. One line:</p>
            <CodeBlock code={`operation = "${displayValue}"`} />
            <p className="text-slate-300 leading-relaxed">
              That single line told the vault to set aside a compartment and place your value inside.
              Step forward — you're about to see what the figureheads never do: what happened inside the vault.
            </p>
          </div>
        )}

        {/* STATE 2 — THE REVEAL (X-ray) */}
        {step === 2 && (
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-amber-300/80">What others never see</p>
            {/* Day 3: the compartment-and-label animation replaces this placeholder */}
            <div className="border border-dashed border-slate-700 rounded-lg p-6 text-center text-slate-500">
              [ compartment-and-label animation goes here — Day 3 ]
            </div>
            <p className="text-lg leading-relaxed">
              The vault opened one <span className="text-amber-200">compartment</span>, placed your value{" "}
              <span className="text-amber-200">"{displayValue}"</span> inside, and fixed a label to the
              front that reads <code className="text-amber-200">operation</code>.
            </p>
            <p className="text-slate-300 leading-relaxed">
              From now on, whenever your systems call <code className="text-amber-200">operation</code>,
              they don't read the word — they go straight to the compartment with that label and take
              what's inside. That is all a variable is: a labeled compartment you can open again later.
              Plain. And the ones who truly understand this hold more than the ones who don't.
            </p>
          </div>
        )}

        {/* STATE 3 — THE CHECK */}
        {step === 3 && (
          <div className="space-y-4">
            <p className="text-lg leading-relaxed">
              Your move. Have the system read back what's in the compartment — by its label, not the value:
            </p>
            	<CodeBlock code="print(operation)" />
            <p className="text-slate-300 leading-relaxed">
              It doesn't print the word "operation". It opens the compartment with that label, finds your
              value, and returns it:
            </p>
            <div className="bg-black rounded-lg p-4 font-mono text-slate-100">{displayValue}</div>
            <p className="text-amber-200 font-medium">
              First asset secured. A variable is a labeled compartment — and you'll line the whole vault
              with them. Welcome to the operation.
            </p>
          </div>
        )}

        {/* nav */}
        <div className="flex justify-between mt-8">
          <button
            onClick={back}
            disabled={step === 0}
            className="px-4 py-2 rounded-lg border border-slate-700 text-slate-300 disabled:opacity-30 disabled:cursor-not-allowed hover:border-slate-500"
          >
            Back
          </button>
          <button
            onClick={next}
            disabled={step === STEPS.length - 1}
            className="px-5 py-2 rounded-lg bg-amber-500 text-slate-950 font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-amber-400"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}