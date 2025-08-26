import { useEffect, useMemo, useRef, useState } from "react";

/**
 * Mobile App – Mental Health Guide (Single-file, ready to paste)
 * - Paste this into: src/App.jsx
 * - Make sure you also completed the Tailwind steps (index.css + tailwind.config.js).
 */

function useScrollSpy(ids, offset = 80) {
  const [activeId, setActiveId] = useState(ids[0] || "");
  useEffect(() => {
    const handler = () => {
      const scrollY = window.scrollY + offset + 1;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) current = id;
      }
      setActiveId(current);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [ids, offset]);
  return activeId;
}

function smoothScrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.pageYOffset - 64;
  window.history.replaceState(null, "", `#${id}`);
  window.scrollTo({ top: y, behavior: "smooth" });
}

/* -------------------------------
   CONTENT: Sections + Link Aliases
---------------------------------*/
const SECTIONS = [
  {
    title: "Homepage",
    id: "homepage",
    html: `
      <p><em>*This guide is not a replacement for professional medical advice. If you need urgent support, please seek professional help.*</em></p>
      <h2>Welcome</h2>
      <p>I have designed the following guide to offer clear, simple steps for you to follow when you are struggling with your mental health – whether it is stress, anxiety, low mood or simply feeling “off”. It is designed to be interactive and to be used in a similar way to the Battlefield Casualty Drills manual.</p>
      <p>You will start at the Homepage, choose the option that best matches how you feel right now and follow the steps provided, or alternatively, go straight to a step or skill you’d like to try. At the end of each section, you will have the option to go back and start the process again, using a different step or technique. That way you can easily find what works for you at that moment. Some techniques may work for you straight away, and others may work better with a little bit of practice.</p>
      <h3>Why I created this guide</h3>
      <p>For most of my life, I was the stereotypical man, who didn’t think much about mental health. That changed suddenly after giving CPR to a close family member who passed away. I wrongly felt that I had let my family down. Panic attacks followed. I researched techniques and created a handwritten reference book to use in times of need. This guide is a digital version of the tried and tested skills and techniques that helped me. Whilst it is not intended to be a replacement for professional help, I hope it can help you too.</p>
      <p><strong>Lance Corporal Dan Griffiths</strong></p>
      <ul>
        <li><a href="#feeling-check">Start Here: How are you feeling?</a></li>
        <li><a href="#grounding-techniques">Grounding Techniques</a></li>
        <li><a href="#progressive-muscle-relaxation">Progressive Muscle Relaxation</a></li>
        <li><a href="#unhelpful-thinking-styles">Unhelpful Thinking Styles</a></li>
        <li><a href="#breathing-retraining">Breathing Retraining</a></li>
        <li><a href="#problem-solving">Problem Solving</a></li>
        <li><a href="#worry-tree">The Worry Tree</a></li>
        <li><a href="#safety-behaviours">Safety Behaviours</a></li>
        <li><a href="#situational-exposure">Situational Exposure</a></li>
        <li><a href="#credits">Credits & Disclaimer</a></li>
      </ul>
    `,
  },
  {
    title: "How are you feeling?",
    id: "feeling-check",
    html: `
      <p><strong>How are you feeling right now?</strong> Tap the option that best matches and follow the steps.</p>
      <ul>
        <li>I am feeling anxious right now → <a href="#grounding-techniques">Grounding Techniques</a> · <a href="#breathing-retraining">Breathing Retraining</a></li>
        <li>I am feeling overwhelmed at work/home → <a href="#grounding-techniques">Grounding</a> · <a href="#progressive-muscle-relaxation">Progressive Relaxation</a> · <a href="#breathing-retraining">Breathing Retraining</a></li>
        <li>I am struggling to focus → <a href="#problem-solving">Problem Solving</a> · <a href="#analysing-thinking">Reviewing Thoughts</a></li>
        <li>I am having trouble sleeping → <a href="#progressive-muscle-relaxation">Progressive Relaxation</a></li>
        <li>I am feeling low or depressed → <a href="#unhelpful-thinking-styles">Unhelpful Thinking Styles</a> → <a href="#analysing-thinking">Analysing Thinking (ABC)</a></li>
      </ul>
    `,
  },
  {
    title: "Anxiety – Grounding Techniques",
    id: "grounding-techniques",
    html: `
      <h2>5-4-3-2-1 Technique</h2>
      <p>Purposefully take in the details of your surroundings. Notice small details your mind might tune out, such as distant sounds or the texture of an ordinary object.</p>
      <ul>
        <li><strong>See</strong> – 5 things you can see</li>
        <li><strong>Touch</strong> – 4 things you can feel</li>
        <li><strong>Hear</strong> – 3 things you can hear</li>
        <li><strong>Smell</strong> – 2 things you can smell</li>
        <li><strong>Taste</strong> – 1 thing you can taste</li>
      </ul>
      <h3>Categories</h3>
      <p>Choose at least three categories and name as many items as you can in each. Spend a few minutes on each category.</p>
      <p><em>Movies · Countries · Books · Cereals · Sports Teams · Colours · Animals · Cities · Cars · Fruit &amp; Veg · TV Shows · Celebrities</em></p>
      <p><em>Tip:</em> On a long parade, work your way through the letters of the alphabet within each category.</p>
      <h3>Mental Exercises (quick distractions)</h3>
      <ul>
        <li>Name all the objects you can see</li>
        <li>Describe in detail the steps for an activity you know well</li>
        <li>Count backwards from 100 by 7s</li>
        <li>Pick an object and describe it (colour, texture, size, weight, scent)</li>
        <li>Spell your full name and the names of 3 other people backwards</li>
        <li>Name all of your family members, their ages and their favourite activities</li>
      </ul>
      <p><a href="#mental-exercises">Move on to "Mental Exercises"</a></p>
      <blockquote><p>“Worry often gives a small thing a big shadow.” — Swedish Proverb</p></blockquote>
      <p>Did this help? <a href="#success">YES</a> / <a href="#try-different">NO</a></p>
    `,
  },
  {
    title: "Mental Exercises",
    id: "mental-exercises",
    html: `
      <p>Use mental exercises to take your mind off uncomfortable thoughts and feelings. They’re discreet and can be used almost anywhere.</p>
      <ul>
        <li>List five songs and hum their first lines</li>
        <li>Do a quick alphabet game with any category</li>
        <li>Count how many blue items you can see</li>
        <li>Silently recite a poem or prayer</li>
      </ul>
    `,
  },
  {
    title: "Anxiety – Progressive Muscle Relaxation",
    id: "progressive-muscle-relaxation",
    html: `
      <p>Muscle relaxation helps when anxiety is associated with muscle tension. Carefully and slowly tense and relax each muscle group.</p>
      <ol>
        <li><strong>Tense</strong> – Tighten the muscle group deliberately for ~5–10 seconds</li>
        <li><strong>Relax</strong> – Release and focus on the contrast for ~10–20 seconds</li>
      </ol>
      <h3>Sequence</h3>
      <ol>
        <li>Right hand &amp; forearm – make a fist</li>
        <li>Right upper arm – bring forearm to shoulder to “make a muscle”</li>
        <li>Left hand &amp; forearm – repeat</li>
        <li>Left upper arm – repeat</li>
        <li>Forehead – raise eyebrows</li>
        <li>Eyes &amp; cheeks – squeeze eyes shut</li>
        <li>Mouth &amp; jaw – open mouth wide</li>
        <li>Neck – look up and gently pull head back</li>
        <li>Shoulders – lift towards ears</li>
        <li>Shoulder blades &amp; back – squeeze blades together, chest forward</li>
        <li>Chest &amp; stomach – breathe in deeply</li>
        <li>Hips &amp; buttocks – squeeze</li>
        <li>Right upper leg – tighten thigh</li>
        <li>Right lower leg – pull toes up (stretch calf)</li>
        <li>Right foot – curl toes down</li>
        <li>Left upper leg – repeat</li>
        <li>Left lower leg – repeat</li>
        <li>Left foot – repeat</li>
      </ol>
      <h3>Monitor your relaxation</h3>
      <p>Rate before/after: Most relaxed 1 — 10 Most tense/anxious. Add comments/reactions each time you practice.</p>
      <blockquote><p>“Almost everything will work again if you unplug it for a few minutes, including you.” — Anne Lamott</p></blockquote>
      <p>Did this help? <a href="#success">YES</a> / <a href="#try-different">NO</a></p>
    `,
  },
  {
    title: "Overwhelmed/Low – Unhelpful Thinking Styles",
    id: "unhelpful-thinking-styles",
    html: `
      <p>When you experience an unhelpful emotion (e.g., anxiety or depression), it’s often preceded by unhelpful assessments and thoughts. Common styles:</p>
      <ul>
        <li><strong>Mental Filter</strong> – Focusing on a negative detail, ignoring positives</li>
        <li><strong>Jumping to Conclusions</strong> – Mind reading &amp; predicting the future</li>
        <li><strong>Personalisation</strong> – Blaming yourself for external events</li>
        <li><strong>Catastrophising</strong> – Blowing things out of proportion</li>
        <li><strong>Black &amp; White Thinking</strong> – All-or-nothing views</li>
        <li><strong>Magnification/Minimisation</strong> – Others’ positives up, yours down</li>
      </ul>
      <p><a href="#analysing-thinking">Move on to "Analysing Thinking" (ABC)</a></p>
    `,
  },
  {
    title: "Reviewing Thoughts – Analysing Thinking (ABC)",
    id: "analysing-thinking",
    html: `
      <p>If unhelpful thoughts lead to distressing emotions, aim to capture those thoughts and shift them to more helpful ones. Use ABC analysis (order applied is often A → C → B):</p>
      <ul>
        <li><strong>A – Activating Event</strong>: Describe the event factually (like a camera). No interpretations.</li>
        <li><strong>C – Consequences</strong>: Note feelings and behaviours. Rate intensity 0–100.</li>
        <li><strong>B – Beliefs</strong>: List thoughts/beliefs/expectations. Underline the “Hot Thought”. Rate belief 0–100.</li>
      </ul>
      <p>After identifying your Hot Thought, continue to <a href="#detective-work">Detective Work</a>.</p>
      <p>Or open the <a href="#thought-diary">Thought Diary</a>.</p>
    `,
  },
  {
    title: "Thought Diary",
    id: "thought-diary",
    html: `
      <h3>Thought Diary</h3>
      <p><strong>A. Activating Event</strong> — Describe the situation factually.</p>
      <p><strong>C. Consequences</strong> — Feelings (0–100) and behaviours.</p>
      <p><strong>B. Beliefs</strong> — List thoughts. Underline Hot Thought. Rate belief 0–100. Note any unhelpful thinking styles.</p>
      <p><a href="#detective-work">Move on to "Detective Work"</a></p>
    `,
  },
  {
    title: "Detective Work",
    id: "detective-work",
    html: `
      <p>Now you have your Hot Thought, ask: What is the factual evidence for and against it?</p>
      <ul>
        <li>List <strong>evidence for</strong> the Hot Thought</li>
        <li>List <strong>evidence against</strong> the Hot Thought</li>
      </ul>
      <p><a href="#disputation">Move on to "Disputation"</a></p>
    `,
  },
  {
    title: "Disputation (Balanced Thoughts)",
    id: "disputation",
    html: `
      <p>Ask yourself:</p>
      <ul>
        <li>What other ways are there to view the situation?</li>
        <li>If I were not feeling this way, how would I view it?</li>
        <li>Realistically, what is the likelihood of that happening?</li>
        <li>How might someone else view this?</li>
        <li>Does thinking this way actually help me?</li>
        <li>What helpful self-statements could I use?</li>
      </ul>
      <p><strong>End Result:</strong> Replace your Hot Thought with balanced statements. Re-rate your emotion intensity and belief in the Hot Thought.</p>
      <blockquote><p>“Stop trying to calm the storm. Calm yourself and the storm will pass.” — Timber Harkeye</p></blockquote>
    `,
  },
  {
    title: "Struggling to Focus – Problem Solving",
    id: "problem-solving",
    html: `
      <p>A step-by-step procedure for defining problems, generating solutions and implementing them.</p>
      <h3>Step 1 – Identify &amp; Define</h3>
      <p>State the problem clearly. Be specific about behaviour/situation/timing/circumstances.</p>
      <h3>Step 2 – Generate Possible Solutions</h3>
      <p>List at least 15 without judging quality. Be creative.</p>
      <h3>Step 3 – Evaluate Alternatives</h3>
      <p>Eliminate unreasonable options, order by preference, list pros/cons.</p>
      <h3>Step 4 – Decide</h3>
      <p>Specify who, how, and when implementation will happen.</p>
      <h3>Step 5 – Implement</h3>
      <p>Carry out the plan.</p>
      <h3>Step 6 – Evaluate</h3>
      <p>Assess effectiveness; revise or choose a new solution if needed.</p>
    `,
  },
  {
    title: "Breathing Retraining",
    id: "breathing-retraining",
    html: `
      <p>Anxiety increases breathing rate (fight-or-flight). Over-breathing reduces CO₂ and can cause dizziness, light-headedness, headache, weakness/tingling, and muscle stiffness. Normal breathing rate is ~10–14 breaths/min.</p>
      <h3>Steps (4-2-6)</h3>
      <ol>
        <li>Sit or lie comfortably</li>
        <li>Inhale through the nose for 4 seconds</li>
        <li>Hold for 2 seconds</li>
        <li>Exhale through the nose for 6 seconds; pause; repeat</li>
      </ol>
      <p><em>Practice, practice, practice.</em></p>
      <p><strong>Just Breathe.</strong></p>
    `,
  },
  {
    title: "Vicious Cycle of Anxiety (and Reversing It)",
    id: "vicious-cycle",
    html: `
      <h3>The Vicious Cycle of Anxiety</h3>
      <p>Escape/avoidance ➜ short-term relief ➜ increased scanning for danger ➜ symptoms intensify ➜ attention narrows ➜ more worry ➜ greater use of safety behaviours.</p>
      <h3>Reversing the Cycle</h3>
      <ul>
        <li>Confront feared situations without safety behaviours</li>
        <li>Use coping skills to manage anxiety to a manageable level</li>
        <li>Build belief in your ability to handle responses</li>
      </ul>
    `,
  },
  {
    title: "The Worry Tree",
    id: "worry-tree",
    html: `
      <h3>The Worry Tree</h3>
      <ol>
        <li>Notice the worry — “What am I worrying about?”</li>
        <li>Is it a current problem or a hypothetical problem? Can I do something about it?</li>
        <li>If <strong>hypothetical</strong> → Let it go. Change focus.</li>
        <li>If a <strong>current problem</strong> → Make an action plan (What? When? How?). Do it now or schedule it for later.</li>
        <li>After acting or scheduling → Let the worry go. Change focus.</li>
      </ol>
    `,
  },
  {
    title: "Fight or Flight Response",
    id: "fight-or-flight",
    html: `
      <h3>Fight or Flight Response</h3>
      <p>A psychological response to a perceived threat. Life-saving when danger is real, but unhelpful when the threat is hypothetical.</p>
      <ul>
        <li>Thoughts race</li>
        <li>Dizziness / light-headedness</li>
        <li>Breathing gets quicker</li>
        <li>Dry mouth</li>
        <li>Adrenaline release</li>
        <li>Heart beats faster</li>
        <li>Bladder urgency</li>
        <li>Nausea / butterflies</li>
        <li>Palms sweaty / hands cold</li>
        <li>Muscles tense</li>
      </ul>
    `,
  },
  {
    title: "Safety Behaviours",
    id: "safety-behaviours",
    html: `
      <h3>What are safety behaviours?</h3>
      <p>Subtle avoidance or precautions used to try to prevent feared outcomes. It’s not the behaviour itself but <em>why</em> you’re doing it that matters.</p>
      <h4>Examples</h4>
      <ul>
        <li>Wearing headphones on public transport (fear of feeling trapped without distraction)</li>
        <li>Avoiding social situations (fear of embarrassment / not knowing what to say)</li>
        <li>Sitting near the exit on transport (fear of being trapped if panic starts)</li>
        <li>Reassurance seeking (“Are you sure it’s OK?”) (fear of mistakes/being unsafe)</li>
        <li>Using your phone as a distraction in social settings (fear of awkwardness or visible symptoms)</li>
      </ul>
      <h4>Why they’re a problem</h4>
      <ul>
        <li>They stop you directly testing fears</li>
        <li>They can become self-fulfilling</li>
        <li>When fears don’t happen, the behaviour gets the credit, increasing dependence</li>
      </ul>
      <p><em>Check:</em> “How anxious would I feel if I could not do this?” If the answer is “very,” it’s likely a safety behaviour.</p>
    `,
  },
  {
    title: "Situational Exposure",
    id: "situational-exposure",
    html: `
      <h3>Confronting Fear</h3>
      <p>Situational exposure helps reduce fear by gradually and repeatedly facing the specific situations that trigger it. Used for panic, agoraphobia, social anxiety, and more. The goal is to teach your brain the situation isn’t dangerous and retrain the stress response.</p>
      <p><a href="#situational-exposure-diary">Open the Situational Exposure Diary</a></p>
    `,
  },
  {
    title: "Situational Exposure Diary",
    id: "situational-exposure-diary",
    html: `
      <h3>Situational Exposure Diary</h3>
      <p><strong>Step/Situation:</strong> Describe the situation you will face.</p>
      <p><strong>Expected Stress (0–100):</strong> _____</p>
      <p><strong>Skills used / difficulties / skills to prepare for next time:</strong></p>
      <p>…………………………………………………………………………………………………………</p>
      <p>…………………………………………………………………………………………………………</p>
      <p><strong>Actual Stress (0–100):</strong> _____</p>
      <p><strong>Goal:</strong> ____________________________________________</p>
      <blockquote><p>“Look after yourself and look after each other. We can do it alone but it’s far easier when we work together.” — Dan Griffiths</p></blockquote>
    `,
  },
  {
    title: "Credits & Disclaimer",
    id: "credits",
    html: `
      <p><strong>Mental Health Support Guide</strong><br/>By Lance Corporal Griffiths</p>
      <p><em>Disclaimer:</em> I am not a professional. I’m sharing skills and techniques that helped me. If you need immediate assistance, please seek professional help.</p>
    `,
  },
];

const LINK_ALIASES = {
  "Start Here": "homepage",
  "Homepage": "homepage",
  "Mental Exercises": "mental-exercises",
  "Grounding Techniques": "grounding-techniques",
  "Progressive Relaxation": "progressive-muscle-relaxation",
  "Unhelpful Thinking": "unhelpful-thinking-styles",
  "Analysing Thinking": "analysing-thinking",
  "Thought Diary": "thought-diary",
  "Detective Work": "detective-work",
  "Disputation": "disputation",
  "Problem Solving": "problem-solving",
  "Breathing Retraining": "breathing-retraining",
  "Vicious Cycle of Anxiety": "vicious-cycle",
  "Worry Tree": "worry-tree",
  "Fight or Flight": "fight-or-flight",
  "Safety Behaviours": "safety-behaviours",
  "Situational Exposure": "situational-exposure",
  "Situational Exposure Diary": "situational-exposure-diary",
  "Useful Tools": "useful-tools",
  "Credits": "credits",
};

/* -------------------------------
   UI: Header / Drawer / TOC / Section
---------------------------------*/
function Header({ onMenu }) {
  return (
    <header className="sticky top-0 z-50 bg-blue-600 text-white px-4 py-3 flex items-center justify-between shadow">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3">
        Skip to content
      </a>
      <div className="font-bold text-base">Mental Health Support Guide</div>
      <button
        onClick={onMenu}
        className="rounded-xl px-3 py-2 bg-blue-700 active:scale-95 focus:outline-none focus:ring focus:ring-white/40"
        aria-label="Open menu"
      >
        Menu
      </button>
    </header>
  );
}

function Drawer({ open, onClose, sections, activeId }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const first = ref.current?.querySelector("input, a, button");
    first?.focus();
  }, [open]);
  return (
    <div className={`fixed inset-0 z-40 ${open ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!open}>
      <div className={`absolute inset-0 bg-black/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} onClick={onClose} />
      <aside
        ref={ref}
        className={`absolute left-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-xl transition-transform ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="p-4 border-b">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Contents</h2>
            <button onClick={onClose} className="rounded px-2 py-1 bg-gray-100">
              Close
            </button>
          </div>
          <TOC sections={sections} activeId={activeId} onJump={(id) => { onClose(); smoothScrollToId(id); }} />
        </div>
      </aside>
    </div>
  );
}

function TOC({ sections, activeId, onJump }) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    if (!q) return sections;
    const s = q.toLowerCase();
    return sections.filter((sec) => sec.title.toLowerCase().includes(s));
  }, [q, sections]);
  return (
    <div className="pt-2">
      <label className="block text-sm text-gray-600">Search</label>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Find a section…"
        className="mt-1 w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <nav className="mt-3 max-h-[70vh] overflow-y-auto pr-1">
        <ul className="space-y-1">
          {filtered.map((sec) => (
            <li key={sec.id}>
              <button
                className={`w-full text-left px-2 py-2 rounded hover:bg-gray-100 ${
                  activeId === sec.id ? "bg-blue-50 text-blue-700" : ""
                }`}
                onClick={() => onJump(sec.id)}
              >
                {sec.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

function Section({ id, title, html }) {
  const onClick = (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    const text = (a.textContent || "").trim();

    if (href.startsWith("#")) {
      e.preventDefault();
      const target = href.slice(1);
      if (target) smoothScrollToId(target);
      return;
    }
    if (!href || href === "#" || href === "javascript:void(0)") {
      const mapped = LINK_ALIASES[text];
      if (mapped) {
        e.preventDefault();
        smoothScrollToId(mapped);
        return;
      }
    }
    if (/^https?:\/\//i.test(href)) {
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    }
  };

  return (
    <section id={id} className="scroll-mt-20">
      <h2 className="text-xl font-bold mb-3">{title}</h2>
      <article
        className="prose prose-blue max-w-none text-[15.5px] leading-7"
        onClick={onClick}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <div className="mt-4 flex gap-2">
        <a className="text-sm underline text-blue-700" href="#homepage">Back to Homepage</a>
        <button className="text-sm underline text-blue-700" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Back to Top
        </button>
      </div>
      <hr className="my-6" />
    </section>
  );
}

function QuickLink({ label, targetId }) {
  return (
    <button
      onClick={() => smoothScrollToId(targetId)}
      className="px-3 py-1.5 rounded-xl text-sm bg-gray-100 hover:bg-gray-200 active:scale-95"
    >
      {label}
    </button>
  );
}

/* -------------------------------
   MAIN APP
---------------------------------*/
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const ids = useMemo(() => SECTIONS.map((s) => s.id), []);
  const activeId = useScrollSpy(ids, 90);

  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash || "").replace("#", "");
    if (hash) setTimeout(() => smoothScrollToId(hash), 100);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header onMenu={() => setMenuOpen(true)} />
      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} sections={SECTIONS} activeId={activeId} />

      <main id="main" className="px-4 pb-16 pt-4 max-w-3xl mx-auto">
        <div className="mb-3 text-xs text-gray-600">
          Current: <span className="font-medium text-gray-800">{SECTIONS.find((s) => s.id === activeId)?.title}</span>
        </div>

        {SECTIONS.map((sec) => (
          <Section key={sec.id} id={sec.id} title={sec.title} html={sec.html} />
        ))}
      </main>

      <nav className="fixed bottom-3 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur border rounded-2xl shadow-lg px-3 py-2 flex gap-2">
        <QuickLink label="Home" targetId="homepage" />
        <QuickLink label="Grounding" targetId="grounding-techniques" />
        <QuickLink label="Breathing" targetId="breathing-retraining" />
        <QuickLink label="PMR" targetId="progressive-muscle-relaxation" />
        <QuickLink label="Thinking" targetId="unhelpful-thinking-styles" />
      </nav>
    </div>
  );
}