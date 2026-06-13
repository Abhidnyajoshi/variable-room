import { useState } from "react";

// Day 1 skeleton: the four states of the Variable Room, wired with useState.
// No styling, no animation yet — that's Days 2 and 3.
// Today's job: get this running locally, deploy it, and understand every line.

const STEPS = ["prompt", "code", "reveal", "check"];

export default function App() {
  const [step, setStep] = useState(0);   // which of the 4 states we're in
  const [name, setName] = useState("");   // the learner's typed name, flows through all steps

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "system-ui", lineHeight: 1.6 }}>
      <p style={{ color: "#888" }}>
        Step {step + 1} of {STEPS.length} — [{STEPS[step]}]
      </p>

      {/* STATE 1: THE ITCH — make them need a variable before they know the word */}
      {step === 0 && (
        <div>
          <p>The island speaks: "Before you enter the forest, I must know who you are.
             Tell me your name — I'll need to remember it later."</p>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Type your name"
          />
        </div>
      )}

      {/* STATE 2: THE MOVE — show them the actual Python */}
      {step === 1 && (
        <div>
          <p>Here is how the island remembers it:</p>
          <pre>name = "{name || "..."}"</pre>
          <p>[ Run button + reveal trigger will live here — Day 3 ]</p>
        </div>
      )}

      {/* STATE 3: THE REVEAL — the X-ray. Day 3 replaces this with the box-and-label animation */}
      {step === 2 && (
        <div>
          <p>[ REVEAL ANIMATION GOES HERE — value slides into a box, the `name` label attaches ]</p>
          <p>You just created a variable. Think of <code>name</code> as a label stuck on a box.
             The box holds "{name || "your value"}". Whenever you say <code>name</code>,
             the island looks in that box.</p>
        </div>
      )}

      {/* STATE 4: THE CHECK — prove it landed by using the value */}
      {step === 3 && (
        <div>
          <p>Now greet the island using your name:</p>
          <pre>print(name)</pre>
          <p>[ Output animation — Day 4 ]  →  {name || "..."}</p>
          <p>That's all a variable is: a labeled box you can look in later.</p>
        </div>
      )}

      <div style={{ marginTop: 24 }}>
        <button onClick={back} disabled={step === 0}>Back</button>
        <button onClick={next} disabled={step === STEPS.length - 1} style={{ marginLeft: 8 }}>
          Next
        </button>
      </div>
    </div>
  );
}