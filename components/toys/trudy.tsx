"use client";

import { useState } from "react";

const FACTS = [
  { fact: "Uses pnpm", known: "Run pnpm build", unknown: "Run npm run build, or your own package manager’s command" },
  { fact: "Deploys to Azure", known: "push the image to your Azure registry", unknown: "push the image to whichever cloud you use" },
  { fact: "Ships on Fridays", known: "and leave it until Friday’s release.", unknown: "and release it when you are ready." },
];

export default function Trudy() {
  const [kept, setKept] = useState([true, true, false]);
  return (
    <div className="trudy">
      <fieldset>
        <legend>What Trudy remembers</legend>
        {FACTS.map(({ fact }, at) => (
          <button key={fact} type="button" aria-pressed={kept[at]} onClick={() => setKept((all) => all.map((is, n) => (n === at ? !is : is)))}>
            {fact}
          </button>
        ))}
      </fieldset>
      <div className="trudy-chat">
        <p className="trudy-ask">How do I ship this?</p>
        <p className="trudy-answer" aria-live="polite">
          {FACTS.map(({ known, unknown }, at) => (
            <span key={known} className={kept[at] ? "known" : ""}>{kept[at] ? known : unknown}{at === 0 ? ", " : " "}</span>
          ))}
        </p>
      </div>
    </div>
  );
}
