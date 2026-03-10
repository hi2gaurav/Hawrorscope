document.documentElement.classList.add("js");

const signs = [
  { name: "Aries", bestTraits: ["Bold", "Initiator", "Fearless"], toxicTraits: ["Impulsive", "Impatient"], luckyNumber: 9, powerColor: "Crimson", element: "Fire", vibe: "Action", image: "https://images.unsplash.com/photo-1462331321792-cc44368b8894?auto=format&fit=crop&w=900&q=80" },
  { name: "Taurus", bestTraits: ["Loyal", "Grounded", "Reliable"], toxicTraits: ["Stubborn", "Possessive"], luckyNumber: 6, powerColor: "Emerald", element: "Earth", vibe: "Stability", image: "https://images.unsplash.com/photo-1454789548928-9efd52dc4031?auto=format&fit=crop&w=900&q=80" },
  { name: "Gemini", bestTraits: ["Curious", "Expressive", "Adaptive"], toxicTraits: ["Restless", "Inconsistent"], luckyNumber: 5, powerColor: "Yellow", element: "Air", vibe: "Ideas", image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=80" },
  { name: "Cancer", bestTraits: ["Empathic", "Protective", "Devoted"], toxicTraits: ["Moody", "Over-sensitive"], luckyNumber: 2, powerColor: "Silver", element: "Water", vibe: "Nurture", image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=900&q=80" },
  { name: "Leo", bestTraits: ["Radiant", "Confident", "Generous"], toxicTraits: ["Dramatic", "Proud"], luckyNumber: 1, powerColor: "Gold", element: "Fire", vibe: "Spotlight", image: "https://images.unsplash.com/photo-1464802686167-b939a6910659?auto=format&fit=crop&w=900&q=80" },
  { name: "Virgo", bestTraits: ["Precise", "Helpful", "Observant"], toxicTraits: ["Critical", "Anxious"], luckyNumber: 4, powerColor: "Olive", element: "Earth", vibe: "Refinement", image: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=900&q=80" },
  { name: "Libra", bestTraits: ["Charming", "Balanced", "Diplomatic"], toxicTraits: ["Indecisive", "People-pleasing"], luckyNumber: 7, powerColor: "Rose", element: "Air", vibe: "Harmony", image: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=900&q=80" },
  { name: "Scorpio", bestTraits: ["Intense", "Loyal", "Strategic"], toxicTraits: ["Secretive", "Controlling"], luckyNumber: 8, powerColor: "Maroon", element: "Water", vibe: "Depth", image: "https://images.unsplash.com/photo-1447433819943-74a20887a5b8?auto=format&fit=crop&w=900&q=80" },
  { name: "Sagittarius", bestTraits: ["Optimistic", "Honest", "Adventurous"], toxicTraits: ["Blunt", "Unsettled"], luckyNumber: 3, powerColor: "Royal Blue", element: "Fire", vibe: "Freedom", image: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=900&q=80" },
  { name: "Capricorn", bestTraits: ["Disciplined", "Focused", "Steady"], toxicTraits: ["Rigid", "Workaholic"], luckyNumber: 10, powerColor: "Charcoal", element: "Earth", vibe: "Legacy", image: "https://images.unsplash.com/photo-1477201372514-6b7e35d4ec73?auto=format&fit=crop&w=900&q=80" },
  { name: "Aquarius", bestTraits: ["Visionary", "Independent", "Inventive"], toxicTraits: ["Detached", "Unpredictable"], luckyNumber: 11, powerColor: "Electric Blue", element: "Air", vibe: "Innovation", image: "https://images.unsplash.com/photo-1461624742304-8f39f7742f9c?auto=format&fit=crop&w=900&q=80" },
  { name: "Pisces", bestTraits: ["Creative", "Compassionate", "Spiritual"], toxicTraits: ["Escapist", "Overgiving"], luckyNumber: 12, powerColor: "Sea Green", element: "Water", vibe: "Dream", image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80" }
];

const activityIdeas = [
  { title: "Micro-Manifest Journal", text: "Write 3 precise wins you want before tonight and take one immediate step toward the first one.", image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80" },
  { title: "10-Minute Energy Reset", text: "Do a short walk without phone distractions and choose one boundary that protects your peace today.", image: "https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?auto=format&fit=crop&w=900&q=80" },
  { title: "Cosmic Generosity", text: "Send gratitude to someone who helped you and close one pending conversation with clarity.", image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=900&q=80" },
  { title: "Creative Charge", text: "Spend 20 minutes building, sketching, composing, or planning something that feels personally meaningful.", image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=900&q=80" }
];

const periodFocus = { daily: "today", monthly: "this month", yearly: "in 2026" };

const elementGuidance = {
  Fire: { career: "act fast but avoid rushed promises", love: "warmth works better than ego", health: "channel excess energy into movement", money: "take bold steps only with clear limits" },
  Earth: { career: "prioritize consistency and practical milestones", love: "small dependable gestures build trust", health: "stable routines improve stamina", money: "steady planning beats quick wins" },
  Air: { career: "networking and communication open doors", love: "clear words reduce misunderstandings", health: "mental rest is as important as productivity", money: "fact-check every opportunity before committing" },
  Water: { career: "intuition plus structure creates progress", love: "emotional honesty strengthens bonds", health: "protect sleep and hydration", money: "avoid emotional spending and review priorities" }
};

const signSelect = document.getElementById("signSelect");
const tabs = document.querySelectorAll(".tab");
const readingTitle = document.getElementById("readingTitle");
const readingDate = document.getElementById("readingDate");
const readingText = document.getElementById("readingText");
const readingWordCount = document.getElementById("readingWordCount");
const downloadPdfBtn = document.getElementById("downloadPdfBtn");
const mood = document.getElementById("mood");
const luckyNumber = document.getElementById("luckyNumber");
const powerColor = document.getElementById("powerColor");
const compatibility = document.getElementById("compatibility");
const zodiacGrid = document.getElementById("zodiacGrid");
const activityTitle = document.getElementById("activityTitle");
const activityText = document.getElementById("activityText");
const activityImage = document.getElementById("activityImage");

let activePeriod = "daily";

function dateSeed() {
  const now = new Date();
  return now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
}

function pick(arr, seed) {
  return arr[Math.abs(seed) % arr.length];
}

function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function clampToWordLimit(text, limit) {
  const words = text.trim().split(/\s+/);
  if (words.length <= limit) return text;
  return `${words.slice(0, limit).join(" ")}.`;
}

function periodDateLabel(period) {
  const now = new Date();
  if (period === "daily") return now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  if (period === "monthly") return now.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  return now.getFullYear().toString();
}

function generateInsight(sign, period) {
  const seed = dateSeed() + sign.name.length;
  const element = elementGuidance[sign.element];
  const progressTone = pick([
    "Momentum increases when you finish the first important task before distractions build.",
    "Your best results come from precision, not speed, during the next cycle.",
    "Expect clarity after one direct conversation you may have delayed.",
    "A measured decision now protects your energy and improves outcomes later."
  ], seed);

  const timingCue = period === "daily"
    ? "Prioritize your top task before midday."
    : period === "monthly"
      ? "Track progress weekly and adjust with evidence, not mood."
      : "Set quarterly milestones and review them at month-end for better long-term accuracy.";

  const text = `${sign.name} ${periodFocus[period]}: ${progressTone} Career: ${element.career}; your ${sign.vibe.toLowerCase()} strength helps when goals are specific. Love: ${element.love}, and compatibility is strongest with people who respect your pace. Health: ${element.health}; recovery is part of progress, not a delay. Money: ${element.money}, with your lucky number ${sign.luckyNumber} best used for planning checkpoints, not random bets. Action: ${timingCue}`;
  return clampToWordLimit(text, 190);
}

function generateReading(sign, period) {
  const baseSeed = dateSeed() + sign.name.length;
  return {
    text: generateInsight(sign, period),
    mood: pick(["Magnetic", "Grounded", "Focused", "Visionary", "Playful", "Calm"], baseSeed + 3),
    compatibility: signs[(signs.indexOf(sign) + 6) % signs.length].name
  };
}

function svgFallback(title, sub) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='900' height='520'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#0f2846'/><stop offset='100%' stop-color='#103f5e'/></linearGradient></defs><rect width='100%' height='100%' fill='url(#g)'/><circle cx='760' cy='80' r='60' fill='rgba(255,183,3,0.35)'/><text x='50%' y='46%' text-anchor='middle' fill='#eaf5ff' font-size='52' font-family='Arial'>${title}</text><text x='50%' y='58%' text-anchor='middle' fill='#9ec2d9' font-size='24' font-family='Arial'>${sub}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function attachFallback(img, primary, fallback) {
  img.onerror = () => {
    img.onerror = null;
    img.src = fallback;
  };
  img.src = primary;
}

function renderReading() {
  const sign = signs.find((s) => s.name === signSelect.value) || signs[0];
  const reading = generateReading(sign, activePeriod);
  const titlePeriod = activePeriod === "yearly" ? "Yearly" : activePeriod.charAt(0).toUpperCase() + activePeriod.slice(1);

  readingTitle.textContent = `${sign.name} ${titlePeriod} Outlook`;
  readingDate.textContent = periodDateLabel(activePeriod);
  readingText.textContent = reading.text;
  readingWordCount.textContent = `${countWords(reading.text)} words`;
  mood.textContent = reading.mood;
  luckyNumber.textContent = sign.luckyNumber;
  powerColor.textContent = sign.powerColor;
  compatibility.textContent = reading.compatibility;

  const act = activityIdeas[(dateSeed() + signs.indexOf(sign)) % activityIdeas.length];
  activityTitle.textContent = `${sign.name}: ${act.title}`;
  activityText.textContent = act.text;
  attachFallback(activityImage, act.image, svgFallback("Daily Activity", sign.name));
}

function renderSignOptions() {
  signs.forEach((sign) => {
    const option = document.createElement("option");
    option.value = sign.name;
    option.textContent = sign.name;
    signSelect.append(option);
  });
  signSelect.value = "Aries";
}

function renderTraitTiles() {
  zodiacGrid.innerHTML = signs.map((sign) => {
    const best = sign.bestTraits.map((t) => `<span class="trait-pill">+ ${t}</span>`).join("");
    const toxic = sign.toxicTraits.map((t) => `<span class="trait-pill">- ${t}</span>`).join("");
    return `
      <article class="zodiac-card glass">
        <img data-sign="${sign.name}" src="${sign.image}" alt="${sign.name} zodiac" loading="lazy" />
        <div class="zodiac-content">
          <h3>${sign.name}</h3>
          <p><strong>Best traits:</strong> ${best}</p>
          <p><strong>Toxic traits:</strong> ${toxic}</p>
          <p><strong>Element:</strong> ${sign.element} | <strong>Fav Number:</strong> ${sign.luckyNumber}</p>
        </div>
      </article>
    `;
  }).join("");

  zodiacGrid.querySelectorAll("img[data-sign]").forEach((img) => {
    const signName = img.dataset.sign;
    img.onerror = () => {
      img.onerror = null;
      img.src = svgFallback(signName, "Zodiac Energy");
    };
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    activePeriod = tab.dataset.period;
    renderReading();
  });
});

signSelect.addEventListener("change", renderReading);

const kundliForm = document.getElementById("kundliForm");
const kundliResult = document.getElementById("kundliResult");

kundliForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const form = new FormData(kundliForm);
  const name = form.get("name").toString();
  const dob = new Date(form.get("dob").toString());
  const month = dob.getMonth();
  const sign = signs[month % 12];
  const lagna = ["Mesha", "Vrishabha", "Mithuna", "Karka", "Simha", "Kanya", "Tula", "Vrischika", "Dhanu", "Makara", "Kumbha", "Meena"][dob.getDate() % 12];
  kundliResult.innerHTML = `
    <h3>${name}, your Kundli Snapshot</h3>
    <p><strong>Janma Rashi:</strong> ${sign.name} | <strong>Lagna:</strong> ${lagna}</p>
    <p><strong>Core Element:</strong> ${sign.element}. You thrive when daily routine supports your ${sign.vibe.toLowerCase()} nature.</p>
    <p><strong>Current Guidance:</strong> Focus on one life pillar this quarter, protect sleep quality, and avoid rushed decisions on high-emotion days.</p>
    <p><strong>Favorable Traits to Activate:</strong> ${sign.bestTraits.join(", ")}.</p>
  `;
});

const signA = document.getElementById("signA");
const signB = document.getElementById("signB");

function fillPairSelectors() {
  signs.forEach((s) => {
    const a = document.createElement("option");
    const b = document.createElement("option");
    a.value = b.value = s.name;
    a.textContent = b.textContent = s.name;
    signA.append(a);
    signB.append(b);
  });
  signA.value = "Aries";
  signB.value = "Libra";
}

document.getElementById("checkMatch").addEventListener("click", () => {
  const a = signs.findIndex((s) => s.name === signA.value);
  const b = signs.findIndex((s) => s.name === signB.value);
  const distance = Math.abs(a - b);
  const score = Math.max(56, 96 - distance * 6 + ((dateSeed() + a + b) % 8));
  const chemistry = score > 84 ? "High-voltage" : score > 72 ? "Balanced" : "Growth-oriented";
  document.getElementById("matchResult").textContent = `${signA.value} + ${signB.value}: ${score}% (${chemistry} chemistry).`;
});

function renderMoonEnergy() {
  const seed = dateSeed();
  const phase = (seed % 100) / 100;
  const meterValue = Math.round(phase * 100);
  document.getElementById("moonMeter").style.width = `${meterValue}%`;
  document.getElementById("moonText").textContent = `Moon energy at ${meterValue}%: prioritize reflective decisions over impulsive moves.`;
}

const chatBody = document.getElementById("chatBody");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

function addMessage(role, text) {
  const div = document.createElement("div");
  div.className = `msg ${role}`;
  div.textContent = text;
  chatBody.append(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function detectSign(text) {
  const lower = text.toLowerCase();
  return signs.find((s) => lower.includes(s.name.toLowerCase())) || signs.find((s) => s.name === signSelect.value) || signs[0];
}

function hodorReply(question) {
  const lower = question.toLowerCase();
  const sign = detectSign(question);

  if (lower.includes("love") || lower.includes("relationship")) return `${sign.name}, love guidance: lead with emotional clarity, avoid assumptions, and choose one honest conversation over mixed signals.`;
  if (lower.includes("career") || lower.includes("job") || lower.includes("business")) return `${sign.name}, career guidance: prioritize one high-impact task, communicate progress early, and protect deep-focus time in the morning.`;
  if (lower.includes("money") || lower.includes("finance")) return `${sign.name}, money guidance: delay impulse purchases by 24 hours and review one recurring expense to increase monthly stability.`;
  if (lower.includes("health")) return `${sign.name}, health guidance: keep sleep timing consistent, hydrate well, and choose sustainable movement over extreme routines.`;
  if (lower.includes("kundli")) return "Use the Kundli section with birth date, time, and place. I can help interpret your life themes once your snapshot is generated.";
  return `${sign.name}, smart cue: ${generateInsight(sign, "daily").split("Action:")[0].trim()} Ask me about love, career, money, health, or timing for focused guidance.`;
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = chatInput.value.trim();
  if (!q) return;
  addMessage("user", q);
  setTimeout(() => addMessage("bot", hodorReply(q)), 220);
  chatInput.value = "";
});

function enableReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
}

function setupThemeToggle() {
  const btn = document.getElementById("themeToggle");
  const stored = localStorage.getItem("hawroscope-theme");
  if (stored === "light") document.body.classList.add("light");

  const sync = () => {
    const isLight = document.body.classList.contains("light");
    btn.textContent = isLight ? "Dark Mode" : "Light Mode";
    localStorage.setItem("hawroscope-theme", isLight ? "light" : "dark");
  };

  btn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    sync();
  });
  sync();
}

function setupGame() {
  const guessInput = document.getElementById("guessInput");
  const guessBtn = document.getElementById("guessBtn");
  const resetBtn = document.getElementById("resetGameBtn");
  const result = document.getElementById("gameResult");

  let tries = 3;
  let secret = (dateSeed() % 12) + 1;

  const reset = () => {
    tries = 3;
    secret = (dateSeed() % 12) + 1;
    result.textContent = "You have 3 attempts.";
    guessInput.value = "";
  };

  guessBtn.addEventListener("click", () => {
    const value = Number(guessInput.value);
    if (value < 1 || value > 12 || Number.isNaN(value)) {
      result.textContent = "Enter a valid number between 1 and 12.";
      return;
    }
    if (tries <= 0) {
      result.textContent = `Game over. Today's lucky star was ${secret}. Press Reset.`;
      return;
    }

    tries -= 1;
    if (value === secret) {
      result.textContent = `Perfect hit. You found star ${secret}. Cosmic luck is with you.`;
      tries = 0;
      return;
    }

    const hint = value > secret ? "Try lower" : "Try higher";
    result.textContent = tries > 0 ? `Not yet. ${hint}. ${tries} attempts left.` : `Game over. Today's lucky star was ${secret}. Press Reset.`;
  });

  resetBtn.addEventListener("click", reset);
  reset();
}

function setupMediaFallbacks() {
  const heroImage = document.getElementById("heroImage");
  const video = document.getElementById("cosmicVideo");
  attachFallback(heroImage, heroImage.src, svgFallback("Hawroscope", "Cosmic Dashboard"));

  video.addEventListener("error", () => {
    video.parentElement.innerHTML = `<img src="${svgFallback("Video Unavailable", "Using animated fallback visual")}" alt="video fallback" style="width:100%;height:180px;object-fit:cover;" />`;
  });
}

function setupPdfExport() {
  const addWrapped = (doc, text, x, y, maxWidth, lineHeight = 16, color = [20, 30, 58]) => {
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, maxWidth);
    doc.text(lines, x, y);
    return y + lines.length * lineHeight;
  };

  const fitHeading = (doc, text, maxWidth, startSize = 31, minSize = 18) => {
    let size = startSize;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(size);
    while (doc.getTextWidth(text) > maxWidth && size > minSize) {
      size -= 1;
      doc.setFontSize(size);
    }
    return size;
  };

  const sectionCard = (doc, title, body, x, y, width, minHeight = 88) => {
    const bodyLines = doc.splitTextToSize(body, width - 24);
    const dynamicHeight = Math.max(minHeight, 48 + bodyLines.length * 14);
    doc.setDrawColor(200, 214, 242);
    doc.setFillColor(247, 250, 255);
    doc.roundedRect(x, y, width, dynamicHeight, 10, 10, "FD");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(25, 44, 86);
    doc.text(title, x + 12, y + 22);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.4);
    doc.text(bodyLines, x + 12, y + 40);
    return dynamicHeight;
  };

  downloadPdfBtn.addEventListener("click", () => {
    const jsPdfApi = window.jspdf && window.jspdf.jsPDF;
    if (!jsPdfApi) {
      alert("PDF engine failed to load. Please check internet once and retry.");
      return;
    }

    const sign = signs.find((s) => s.name === signSelect.value) || signs[0];
    const reading = generateReading(sign, activePeriod);
    const dateLabel = periodDateLabel(activePeriod);
    const baseSeed = dateSeed() + sign.name.length;
    const now = new Date();

    const luckyWindows = ["06:40-07:20", "09:10-10:00", "12:20-13:05", "16:10-17:00", "20:15-21:00"];
    const moonStyles = ["Waxing energy", "Reflective moon", "Action moon", "Calm lunar phase", "Breakthrough tide"];
    const ritualStack = [
      "10-minute breath reset before first major decision",
      "Write 3 micro-wins before sleeping",
      "Complete one unfinished task before noon",
      "Send one gratitude message and one boundary message",
      "No impulse spending for the next 24 hours"
    ];
    const cautionList = [
      "Avoid emotional overcommitment.",
      "Do not skip recovery time.",
      "Pause before replying in conflict.",
      "Check details before agreement.",
      "Keep expectations realistic."
    ];

    const doc = new jsPdfApi({ unit: "pt", format: "a4" });
    const pageW = doc.internal.pageSize.getWidth();
    const pageH = doc.internal.pageSize.getHeight();

    doc.setFillColor(14, 22, 44);
    doc.rect(0, 0, pageW, pageH, "F");
    doc.setFillColor(25, 44, 86);
    doc.circle(pageW - 78, 92, 55, "F");
    doc.setFillColor(255, 183, 3);
    doc.circle(pageW - 96, 76, 11, "F");

    doc.setTextColor(240, 246, 255);
    const coverTitle = `${sign.name} ${activePeriod.toUpperCase()} COSMIC DOSSIER`;
    const coverTitleSize = fitHeading(doc, coverTitle, pageW - 112, 31, 18);
    doc.text(coverTitle, 46, 86);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12.5);
    const metaY = coverTitleSize > 24 ? 122 : 114;
    doc.text(`Generated: ${now.toLocaleString()}`, 46, metaY);
    doc.text(`Element: ${sign.element} | Power Color: ${sign.powerColor} | Lucky Number: ${sign.luckyNumber}`, 46, metaY + 20);
    doc.text(`Compatibility Axis: ${reading.compatibility} | Mood Signature: ${reading.mood}`, 46, metaY + 40);

    doc.setFillColor(255, 255, 255);
    doc.roundedRect(38, 186, pageW - 76, 188, 16, 16, "F");
    doc.setTextColor(24, 37, 72);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Executive Horoscope Insight", 56, 214);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11.2);
    addWrapped(doc, reading.text, 56, 238, pageW - 112, 16, [34, 47, 87]);

    doc.setFillColor(36, 56, 98);
    doc.roundedRect(38, 390, pageW - 76, 138, 16, 16, "F");
    doc.setTextColor(235, 245, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("Fine-Grain Personal Blueprint", 56, 416);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.8);
    const fineText = `Vibe Driver: ${sign.vibe}. Strong Traits: ${sign.bestTraits.join(", ")}. Shadow Triggers: ${sign.toxicTraits.join(", ")}. Lucky Action Window (${dateLabel}): ${luckyWindows[baseSeed % luckyWindows.length]}. Lunar Tone: ${moonStyles[baseSeed % moonStyles.length]}.`;
    addWrapped(doc, fineText, 56, 440, pageW - 112, 15, [232, 243, 255]);

    doc.setFontSize(9.8);
    doc.setTextColor(184, 203, 236);
    doc.text("Hawroscope Confidential Report • Page 1/3", 46, pageH - 28);

    doc.addPage();
    doc.setFillColor(245, 248, 255);
    doc.rect(0, 0, pageW, pageH, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(20, 33, 68);
    doc.text("Life Domains Deep Dive", 42, 56);

    let y = 82;
    const sectionWidth = (pageW - 100) / 2;

    const careerBlock = `${sign.name} thrives when objectives are broken into weekly deliverables. During ${periodFocus[activePeriod]}, your career edge comes from consistent output and visible communication. Keep one high-value result measurable.`;
    const financeBlock = `Money pattern for ${activePeriod}: maintain a firm budget cap and review non-essential spend every 7 days. Favor compounding moves over high-noise opportunities.`;
    const loveBlock = `In relationships, your ${sign.element.toLowerCase()} element asks for emotional timing. Lead with clarity and avoid reactive assumptions. One honest conversation can reset the tone quickly.`;
    const healthBlock = `Health priority: protect sleep rhythm, hydration, and recovery. Short daily mobility or walking sessions amplify focus and reduce mental clutter.`;

    const h1 = sectionCard(doc, "Career Trajectory", careerBlock, 42, y, sectionWidth);
    const h2 = sectionCard(doc, "Finance Calibration", financeBlock, 58 + sectionWidth, y, sectionWidth);
    y += Math.max(h1, h2) + 16;

    const h3 = sectionCard(doc, "Love and Social Field", loveBlock, 42, y, sectionWidth);
    const h4 = sectionCard(doc, "Health and Energy", healthBlock, 58 + sectionWidth, y, sectionWidth);
    y += Math.max(h3, h4) + 16;

    const activity = activityIdeas[(dateSeed() + signs.indexOf(sign)) % activityIdeas.length];
    const xfactorDetail = `Today's X-Factor: ${activity.title}. ${activity.text} Micro-detail: start within the first 90 minutes after waking to maximize adherence.`;
    const ritualDetail = `Ritual Stack: ${ritualStack[(baseSeed + 1) % ritualStack.length]}; ${ritualStack[(baseSeed + 2) % ritualStack.length]}; ${ritualStack[(baseSeed + 3) % ritualStack.length]}.`;

    const h5 = sectionCard(doc, "X-Factor Performance", xfactorDetail, 42, y, sectionWidth);
    const h6 = sectionCard(doc, "Intricate Ritual Protocol", ritualDetail, 58 + sectionWidth, y, sectionWidth);
    y += Math.max(h5, h6);

    const pulse = [62, 74, 88, 70, 79, 84];
    const scoreStartY = Math.min(y + 22, pageH - 150);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(37, 52, 89);
    doc.text("Dynamic Energy Meters", 42, scoreStartY);
    const labels = ["Focus", "Love", "Money", "Health", "Social", "Spiritual"];
    labels.forEach((label, i) => {
      const value = pulse[(baseSeed + i) % pulse.length];
      const yy = scoreStartY + 16 + i * 16;
      doc.setFillColor(225, 232, 247);
      doc.roundedRect(42, yy, 180, 10, 4, 4, "F");
      doc.setFillColor(54, 91, 162);
      doc.roundedRect(42, yy, value * 1.6, 10, 4, 4, "F");
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.2);
      doc.setTextColor(47, 66, 108);
      doc.text(`${label}: ${value}%`, 230, yy + 8);
    });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.8);
    doc.setTextColor(96, 110, 142);
    doc.text("Hawroscope Confidential Report • Page 2/3", 42, pageH - 28);

    doc.addPage();
    doc.setFillColor(12, 27, 58);
    doc.rect(0, 0, pageW, pageH, "F");
    doc.setTextColor(242, 248, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(fitHeading(doc, "Strategic Year Map and Personal Codex", pageW - 84, 24, 18));
    doc.text("Strategic Year Map and Personal Codex", 42, 60);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11.2);
    const roadmap = `Quarter Focus: Q1 foundations, Q2 expansion, Q3 correction, Q4 consolidation. For ${sign.name}, the non-negotiable pattern is to protect attention first, then scale output. Decision filter: if a choice weakens sleep, clarity, or integrity, postpone it.`;
    addWrapped(doc, roadmap, 42, 90, pageW - 84, 16, [234, 244, 255]);

    doc.setFillColor(255, 255, 255);
    doc.roundedRect(38, 146, pageW - 76, 230, 16, 16, "F");
    doc.setTextColor(22, 38, 74);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("12-Month Micro-Compass", 56, 172);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.4);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    let lineY = 196;
    months.forEach((m, i) => {
      const tag = pick(["Build", "Refine", "Communicate", "Rest", "Scale", "Review"], baseSeed + i);
      const cue = pick(["network intentionally", "budget tightly", "repair routine", "show work publicly", "protect boundaries", "simplify priorities"], baseSeed + i + 2);
      doc.text(`${m}: ${tag} phase - ${cue}.`, 56, lineY);
      lineY += 14;
    });

    doc.setFillColor(255, 198, 56);
    doc.roundedRect(38, 392, pageW - 76, 146, 16, 16, "F");
    doc.setTextColor(56, 31, 0);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("Risk Controls and Precision Notes", 56, 418);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.8);

    const notes = `Caution Index: ${cautionList[(baseSeed + 4) % cautionList.length]} Secondary: ${cautionList[(baseSeed + 2) % cautionList.length]} Alignment Rule: act on facts, not urgency. Intricate cue: schedule critical calls in your lucky window (${luckyWindows[(baseSeed + 1) % luckyWindows.length]}), and keep a 2-minute breath reset before high-stakes replies.`;
    addWrapped(doc, notes, 56, 442, pageW - 112, 15, [74, 46, 0]);

    doc.setTextColor(179, 203, 239);
    doc.setFontSize(9.8);
    doc.text("Hawroscope Confidential Report • Page 3/3", 42, pageH - 28);

    doc.save(`${sign.name.toLowerCase()}-${activePeriod}-hawroscope-dossier.pdf`);
  });
}
document.getElementById("year").textContent = new Date().getFullYear();
renderSignOptions();
renderTraitTiles();
fillPairSelectors();
renderReading();
renderMoonEnergy();
setupThemeToggle();
setupGame();
setupMediaFallbacks();
setupPdfExport();
enableReveal();

