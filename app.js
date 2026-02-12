const FRAME_LINES = [
  "Guard your judgment;",
  "Train your desire;",
  "Steady your will;",
  "Simplify your aim;",
  "Respect what is real;",
  "Practice your character;",
];

const CORE_LINES = [
  "choose the response before emotion chooses for you",
  "let facts arrive before conclusions",
  "use delay as medicine for anger",
  "turn setbacks into drills for patience",
  "speak only what improves the moment",
  "measure success by integrity, not applause",
  "protect your mornings from noise",
  "end each task before reaching for another",
  "accept limits and work clearly within them",
  "replace complaint with one concrete action",
  "treat comfort as rest, not residence",
  "honor effort even when outcomes are slow",
  "make room for silence before decisions",
  "test your fears against present evidence",
  "withdraw value from what can vanish overnight",
  "keep promises to yourself in small things",
  "return attention to the duty in front of you",
  "refuse to borrow tomorrow's troubles",
  "prefer usefulness over being impressive",
  "let criticism refine you, not define you",
  "practice enough restraint to remain free",
  "meet urgency with order, not panic",
  "let gratitude interrupt entitlement",
  "ask of each choice: is it honest",
  "hold possessions lightly and principles firmly",
  "replace envy with disciplined admiration",
  "make peace with uncertainty by preparing well",
  "show kindness without bargaining for return",
  "leave every conversation cleaner than you found it",
  "keep your standards stable across moods",
  "reduce desires until needs become visible",
  "make time an ally by naming priorities",
  "study your impulses before obeying them",
  "repair quickly when you have done wrong",
  "keep your language calm under pressure",
  "act on values especially when unseen",
  "convert waiting into practice",
  "limit comparison and expand responsibility",
  "let endings remind you to begin now",
  "expect change and travel light",
  "when in doubt, choose the more courageous honesty",
  "do not chase control where none exists",
  "return to breath when thought becomes crowded",
  "trade perfectionism for steady craftsmanship",
  "use discomfort as a teacher, not a verdict",
  "remember that attention is your main currency",
  "forgive quickly so bitterness cannot rent space",
  "prefer depth over speed in important work",
  "stay teachable when praised",
  "stay upright when blamed",
  "simplify routines so discipline costs less",
  "name what matters before the day starts",
  "leave room in plans for human unpredictability",
  "set boundaries where peace is leaking",
  "notice beauty even on difficult days",
  "practice enough to trust yourself in hardship",
  "let your work be quiet and your standards loud",
  "accept help without surrendering responsibility",
  "keep your mind where your feet are",
  "judge the day by virtue, not volume",
  "finish with reflection so tomorrow begins wiser",
];

const AUTHORS = ["Marcus Aurelius", "Seneca", "Epictetus"];

const THEMES = [
  "control",
  "judgment",
  "discipline",
  "temperance",
  "courage",
  "patience",
  "presence",
  "service",
  "humility",
  "clarity",
  "resilience",
  "gratitude",
];

const ACTIONS = [
  "Write one sentence about what is in your control and ignore the rest for one hour.",
  "Pause for ten breaths before responding to the next stressful message.",
  "Replace one complaint today with a specific action you can complete in five minutes.",
  "Do the hardest meaningful task first and finish it before checking distractions.",
  "End the day by listing one choice that matched your values.",
  "Speak more slowly in one difficult conversation and notice the shift.",
  "Keep your phone away for a focused 25-minute block and complete one priority.",
  "Choose one desire to postpone and observe how your mind reacts.",
  "Thank someone directly for a contribution you usually overlook.",
  "Review one mistake without self-attack and extract one practical lesson.",
  "Take a short silent walk and return with a clearer next step.",
  "Close the day with a two-line journal: what mattered, what to improve.",
];

const QUESTIONS = [
  "What would a calm and honorable response look like right now?",
  "Which part of this pressure is story, and which part is fact?",
  "If this challenge trained a virtue, which virtue is it?",
  "What can be simplified so your values become easier to follow?",
  "What would you do if you needed no external approval?",
  "What single action would make tonight feel honest?",
  "Where are you spending energy without influence?",
  "What expectation can you release to regain peace?",
  "What boundary would protect your focus this afternoon?",
  "How can you turn this delay into meaningful practice?",
  "What small repair would improve this relationship today?",
  "What should receive your best attention before the day ends?",
];

function buildReflections() {
  const reflections = [];

  FRAME_LINES.forEach((frame, frameIndex) => {
    CORE_LINES.forEach((core, coreIndex) => {
      const day = reflections.length + 1;
      const quote = `${frame} ${core}.`;
      const author = AUTHORS[(frameIndex + coreIndex) % AUTHORS.length];
      const theme = THEMES[(frameIndex * 7 + coreIndex) % THEMES.length];
      const action = ACTIONS[(day + coreIndex) % ACTIONS.length];
      const question = QUESTIONS[(day + frameIndex) % QUESTIONS.length];

      const explanation = `This reflection points to ${theme} as a daily practice, not an abstract idea. Day ${day} asks you to apply the quote in behavior: ${action} Notice how calm follows when your attention returns to choices instead of circumstances. End by asking yourself: ${question}`;

      reflections.push({ quote, author, explanation });
    });
  });

  return reflections;
}

function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

const reflections = buildReflections();
let selectedDate = new Date();

function render() {
  const dayOfYear = getDayOfYear(selectedDate);
  const totalDays = isLeapYear(selectedDate.getFullYear()) ? 366 : 365;
  const reflection = reflections[dayOfYear - 1];

  const formattedDate = selectedDate.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  document.getElementById("date").textContent = formattedDate;
  document.getElementById("quote").textContent = `“${reflection.quote}”`;
  document.getElementById("author").textContent = `- ${reflection.author}`;
  document.getElementById("explanation").textContent = reflection.explanation;
  document.getElementById("day-index").textContent = `Day ${dayOfYear} of ${totalDays}`;
}

function shiftDay(offset) {
  selectedDate = new Date(
    selectedDate.getFullYear(),
    selectedDate.getMonth(),
    selectedDate.getDate() + offset
  );
  render();
}

document.getElementById("prev-day").addEventListener("click", () => shiftDay(-1));
document.getElementById("next-day").addEventListener("click", () => shiftDay(1));
document.getElementById("today").addEventListener("click", () => {
  selectedDate = new Date();
  render();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") shiftDay(-1);
  if (event.key === "ArrowRight") shiftDay(1);
});

render();
