const STORAGE_KEY = "atlInnovationGymV1";

const defaultState = {
  completedReps: [],
  problems: [],
  completedMissions: [],
  testPlans: [],
  iterations: [],
  scenarioWins: 0,
  pitches: [],
  rubric: {}
};

const dailyReps = [
  ["Find three small problems involving water around your home or school.", "Do not suggest solutions yet. Describe who faces each problem and when."],
  ["Imagine five different uses for an empty cardboard box.", "Quantity first: unusual ideas are welcome."],
  ["Redesign a spoon for someone who finds gripping difficult.", "Think about shape, texture, weight and cleaning."],
  ["Choose a classroom object and ask three questions beginning with ‘What if…?’", "Questions can change size, material, user or location."],
  ["Draw or describe three ways to keep a book upright without holding it.", "Make the three ideas genuinely different."],
  ["Find one object with too many parts. How could you simplify it?", "Name the essential function before removing anything."],
  ["Think of four ways to alert someone without making a sound.", "Consider light, movement, touch and position."],
  ["Choose a common school rule. What problem is it trying to solve?", "Understanding the reason may reveal a better solution."],
  ["List three assumptions behind an automatic plant-watering idea.", "For example: all plants need the same amount of water."],
  ["Make a chain: observation → possible cause → simple test.", "Use something you noticed today."],
  ["How might a school bag work differently for a child using crutches?", "Focus on the user’s real movements and constraints."],
  ["Think of five ways to join two pieces of cardboard.", "At least two ideas must not use glue or tape."],
  ["Improve a dustbin for someone who cannot use their hands.", "Consider opening, closing, emptying and cleaning."],
  ["Choose something that gets wasted at school. Find three possible causes.", "Avoid blaming people; examine the system."],
  ["Invent two uses for rainwater collected from a roof model.", "Consider safety: not all collected water is safe to drink."],
  ["Explain a bicycle bell as input → process → output.", "Then do the same for an automatic streetlight."],
  ["Name four ways to make a paper tower more stable.", "Think about base, height, shape and weight distribution."],
  ["Choose an everyday task and write an algorithm with exactly six steps.", "Ask whether another person could follow it without guessing."],
  ["Find a design that works for adults but may fail for children.", "Describe reach, strength, understanding or safety differences."],
  ["Imagine your prototype costs twice the budget. Suggest three changes.", "Protect the essential function while reducing cost."]
];

const missions = [
  {icon:"🌉", title:"Paper Bridge", time:"20 min", materials:"2 sheets of paper, two books, coins", challenge:"Build a bridge across a 20 cm gap that holds the most coins.", criteria:["Spans the full gap", "Uses no tape between the books", "Load is tested fairly"], test:"Count the coins before failure. Change one fold and test again."},
  {icon:"📱", title:"Cardboard Stand", time:"20 min", materials:"Waste cardboard, tape, safe scissors", challenge:"Build a stable stand for a phone-sized object or book.", criteria:["Does not tip during normal use", "Uses little material", "Object can be placed and removed easily"], test:"Try three viewing angles and ask one user for feedback."},
  {icon:"🥚", title:"Safe Landing", time:"25 min", materials:"Paper, straws, string, tape, a boiled egg or small ball", challenge:"Protect a fragile object during a short, adult-supervised drop.", criteria:["Uses only listed material", "Object is easy to remove", "Drop area is safe and clear"], test:"Begin from a very low height. Observe where force reaches the object."},
  {icon:"💧", title:"Splash Stopper", time:"25 min", materials:"Bottle, tray, cardboard, tape", challenge:"Model a way to reduce water splashing around a public tap.", criteria:["Reduces splash", "Does not block normal use", "Can be cleaned"], test:"Pour the same cup of water before and after. Compare the spill."},
  {icon:"🌬️", title:"Wind Vehicle", time:"25 min", materials:"Paper, bottle caps, straws, cardboard", challenge:"Make a small vehicle move using air from a hand fan or blown balloon.", criteria:["Moves without being pushed", "Wheels rotate freely", "Test distance is marked"], test:"Measure distance over three trials and improve the weakest part."},
  {icon:"📦", title:"Minimum Packaging", time:"20 min", materials:"Waste paper or cardboard, tape, small object", challenge:"Protect an object using the least packaging material possible.", criteria:["Object remains protected", "Package opens easily", "Material amount is measured"], test:"Remove 10% of the material and test whether it still works."},
  {icon:"🪧", title:"Inclusive Sign", time:"15 min", materials:"Paper, markers, tape", challenge:"Design a classroom sign understandable to young readers and people with colour-vision differences.", criteria:["Uses words and a symbol", "Strong contrast", "Readable from two metres"], test:"Show it for five seconds, hide it and ask what it meant."},
  {icon:"🧹", title:"No-Touch Picker", time:"30 min", materials:"Cardboard, string, straws, tape", challenge:"Move a light paper object 50 cm without touching it directly.", criteria:["Hands stay away from object", "Device is reusable", "Movement is controlled"], test:"Time three attempts and identify where control is lost."},
  {icon:"🌧️", title:"Rain Collector", time:"25 min", materials:"Bottle, paper, tray, tape", challenge:"Model a roof system that guides the most rainwater into a container.", criteria:["Water reaches container", "Model does not collapse", "Splash loss is limited"], test:"Use the same measured cup of water for each roof design."},
  {icon:"📚", title:"Book Carry Helper", time:"25 min", materials:"Cardboard, cloth strip or string, tape", challenge:"Design a safer way to carry three books for a user with one hand occupied.", criteria:["Books remain secure", "Handle is comfortable", "Loading is simple"], test:"Ask a user to load, carry and unload it; record difficulties."},
  {icon:"🔔", title:"Silent Reminder", time:"20 min", materials:"Paper mechanisms, rubber band, string, coloured card", challenge:"Create a non-electronic reminder that alerts one person without disturbing others.", criteria:["Visible or touch-based cue", "Resets easily", "Does not distract nearby users"], test:"Let a user try it without instructions and observe understanding."},
  {icon:"🏗️", title:"Earthquake Tower", time:"25 min", materials:"Straws or rolled paper, tape, cardboard", challenge:"Build a tall tower that stays standing when its base is gently shaken.", criteria:["At least 30 cm tall", "Freestanding", "Safe shaking test"], test:"Change bracing or base width, then repeat the same shake pattern."}
];

const scenarios = {
  user: [
    {q:"Your lunchbox reminder works, but its alarm disturbs the whole class. What should you test next?", o:["Make it louder", "Try a small light or gentle vibration with the owner", "Remove every reminder"], a:1, e:"Keep the useful function while reducing harm to other users."},
    {q:"Four of five younger users cannot reach your prototype’s button. What is the strongest response?", o:["Tell them to stretch", "Move or duplicate the control, then test again", "Ask only taller students next time"], a:1, e:"User-test evidence should change the design, especially when accessibility is involved."},
    {q:"Which interview question is least likely to push the user toward your idea?", o:["You like my automatic bin, right?", "When is using this bin difficult for you?", "Wouldn’t a robot be better?"], a:1, e:"Neutral, open questions reveal experiences instead of seeking agreement."},
    {q:"Two users request opposite features. What should the team do first?", o:["Choose randomly", "Ask why each feature matters and look for an adjustable solution", "Ignore both"], a:1, e:"The reason behind a request often reveals a flexible design or different use cases."},
    {q:"A prototype looks attractive, but users repeatedly misunderstand it. Which evidence matters more?", o:["Its appearance", "Observed user difficulty", "The maker’s confidence"], a:1, e:"A design must work for its intended users; observation is stronger than preference."}
  ],
  compute: [
    {q:"A plant alarm needs to warn only when soil is dry. Which rule is best?", o:["IF soil moisture is low, THEN turn warning light on", "Repeat forever: make sound", "IF temperature is high, THEN delete the sensor"], a:0, e:"A useful condition connects the relevant sensor input to the desired output."},
    {q:"A robot repeats ‘move 2 steps, turn right’ four times. What path is most likely?", o:["A square", "A straight line", "A triangle"], a:0, e:"Four equal movements separated by right-angle turns trace a square."},
    {q:"A program works for most ages but fails at exactly age 10. What should you inspect?", o:["The boundary condition such as > versus >=", "The screen colour", "The computer’s weight"], a:0, e:"Edge cases commonly expose mistakes in comparison operators."},
    {q:"Which sequence is the clearest handwashing algorithm?", o:["Dry, wet, soap, rinse", "Wet, soap, scrub, rinse, dry", "Soap, dry, rinse, wet"], a:1, e:"Algorithms need an ordered sequence that another person can follow."},
    {q:"A distance sensor reads the wall correctly, but the robot keeps moving. Which part should you debug next?", o:["The IF–THEN rule and motor command", "The wheel colour", "The name of the project"], a:0, e:"The input works, so trace how the program processes it and controls the output."}
  ],
  ethics: [
    {q:"A classroom device records every student’s voice although it only needs to count noise peaks. What is the better design?", o:["Store all recordings forever", "Measure sound level without saving conversations", "Publish the recordings"], a:1, e:"Collect only the data needed for the function. This protects privacy."},
    {q:"Your model uses a new disposable battery every day. What is the strongest improvement?", o:["Hide used batteries", "Reduce power use and explore rechargeable energy", "Use two batteries each day"], a:1, e:"Sustainable design reduces consumption and plans for reuse or safe disposal."},
    {q:"The cheapest material breaks quickly and creates sharp edges. What should guide the choice?", o:["Price alone", "Safety, durability, cost and user need together", "Whichever colour looks best"], a:1, e:"Responsible innovation balances several constraints; safety is non-negotiable."},
    {q:"An AI tool sometimes identifies one group of users incorrectly. What should the team do?", o:["Deploy it everywhere immediately", "Test with diverse users, investigate bias and add human review", "Hide the error"], a:1, e:"Fairness requires representative testing, transparency and safeguards."},
    {q:"You found an online project almost identical to your idea. What is the ethical response?", o:["Copy it and claim it", "Credit the source, understand it and develop your own tested improvement", "Remove the creator’s name"], a:1, e:"Research can inspire improvement, but sources and original contributions should be acknowledged."}
  ]
};

const rubricSkills = [
  ["Curiosity", "I ask useful questions and investigate instead of guessing."],
  ["Problem discovery", "I identify a specific user, need and evidence."],
  ["Idea fluency", "I produce several different ideas before choosing."],
  ["Scientific reasoning", "I predict, control variables and measure results."],
  ["Resourcefulness", "I build safely with available materials."],
  ["Iteration", "I change ideas using evidence from tests."],
  ["Computational thinking", "I use sequences, conditions and debugging."],
  ["Collaboration", "I listen, share and build on other ideas."],
  ["Ethics & sustainability", "I consider safety, fairness, privacy and waste."],
  ["Communication", "I explain the problem, evidence, idea and next step."]
];

let state = loadState();
let currentRep = getRepIndex();
let currentPlay = "user";
let scenarioIndex = 0;
let selectedMission = null;
let pitchText = "";
let timerSeconds = 90;
let timerHandle = null;

function $(id) { return document.getElementById(id); }
function loadState() {
  try { return {...defaultState, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")}; }
  catch (_) { return {...defaultState}; }
}
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateDashboard();
}
function safe(value) { return String(value || "").trim(); }
function formatDate(value) { return new Date(value).toLocaleDateString(undefined, {day:"numeric", month:"short"}); }
function getRepIndex() {
  const start = new Date(new Date().getFullYear(), 0, 0);
  const day = Math.floor((new Date() - start) / 86400000);
  return day % dailyReps.length;
}

function updateDashboard() {
  $("statReps").textContent = state.completedReps.length;
  $("statProblems").textContent = state.problems.length;
  $("statMissions").textContent = state.completedMissions.length;
  $("statIterations").textContent = state.iterations.length;
  const score = Math.min(100, state.completedReps.length * 3 + state.problems.length * 5 + state.completedMissions.length * 8 + state.iterations.length * 6 + state.scenarioWins * 2 + state.pitches.length * 4);
  $("passportBar").style.width = score + "%";
  $("passportMessage").textContent = score === 0 ? "Complete your first activity to begin the passport." : score < 35 ? "Explorer level: keep noticing and recording evidence." : score < 70 ? "Builder level: your test-and-improve habit is growing." : score < 100 ? "Innovator level: strengthen your weakest rubric skill next." : "Innovation Champion: continue solving meaningful real-world problems.";
  renderPassportSummary();
}

function renderRep() {
  const rep = dailyReps[currentRep];
  $("repNumber").textContent = `REP ${String(currentRep + 1).padStart(2,"0")}`;
  $("repPrompt").textContent = rep[0];
  $("repHint").textContent = rep[1];
  $("repResponse").value = "";
  $("repFeedback").classList.add("hidden");
}

$("newRep").addEventListener("click", () => { currentRep = (currentRep + 1) % dailyReps.length; renderRep(); });
$("completeRep").addEventListener("click", () => {
  const response = safe($("repResponse").value);
  if (response.length < 8) { $("repFeedback").textContent = "Add at least one clear idea before completing the rep."; $("repFeedback").classList.remove("hidden"); return; }
  state.completedReps.push({prompt:dailyReps[currentRep][0], response, date:new Date().toISOString()});
  saveState();
  $("repFeedback").textContent = "Rep complete! Strong innovators practise producing and explaining ideas.";
  $("repFeedback").classList.remove("hidden");
});

$("problemForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  state.problems.unshift({...data, date:new Date().toISOString()});
  event.currentTarget.reset(); saveState(); renderProblems();
});

function renderProblems() {
  const box = $("problemList"); box.innerHTML = "";
  if (!state.problems.length) { box.innerHTML = '<div class="empty-state">No observations saved yet. Your first good problem is waiting to be noticed.</div>'; return; }
  state.problems.forEach((item,index) => box.appendChild(savedItem(item.problem, `${item.user} · ${item.context}`, `Evidence: ${item.evidence}`, "problem", index)));
}

function savedItem(title, meta, detail, type, index) {
  const article = document.createElement("article"); article.className = "saved-item";
  const content = document.createElement("div");
  const strong = document.createElement("strong"); strong.textContent = title;
  const p1 = document.createElement("p"); p1.textContent = meta;
  const p2 = document.createElement("p"); p2.textContent = detail;
  const button = document.createElement("button"); button.className = "delete-item"; button.type = "button"; button.textContent = "Remove";
  button.addEventListener("click", () => { state[type === "problem" ? "problems" : "iterations"].splice(index,1); saveState(); type === "problem" ? renderProblems() : renderIterations(); });
  content.append(strong,p1,p2); article.append(content,button); return article;
}

function renderMissions() {
  const list = $("missionList"); list.innerHTML = "";
  missions.forEach((mission,index) => {
    const button = document.createElement("button");
    const done = state.completedMissions.includes(index);
    button.className = `mission-button${selectedMission === index ? " active" : ""}${done ? " done" : ""}`;
    button.innerHTML = `<span class="mission-icon">${mission.icon}</span><span><strong>${mission.title}</strong><small>${mission.time}</small></span><span class="mission-check">${done ? "✓" : ""}</span>`;
    button.addEventListener("click", () => { selectedMission = index; renderMissions(); renderMissionDetail(index); });
    list.appendChild(button);
  });
}

function renderMissionDetail(index) {
  const m = missions[index]; const done = state.completedMissions.includes(index);
  const detail = $("missionDetail"); detail.innerHTML = "";
  const label = document.createElement("p"); label.className = "mission-label"; label.textContent = `${m.time} · ${done ? "Completed" : "Ready to build"}`;
  const h3 = document.createElement("h3"); h3.textContent = `${m.icon} ${m.title}`;
  const challenge = document.createElement("p"); challenge.textContent = m.challenge;
  const h4a = document.createElement("h4"); h4a.textContent = "Materials";
  const materials = document.createElement("p"); materials.textContent = m.materials;
  const h4b = document.createElement("h4"); h4b.textContent = "Success criteria";
  const ul = document.createElement("ul"); m.criteria.forEach(text => { const li=document.createElement("li"); li.textContent=text; ul.appendChild(li); });
  const h4c = document.createElement("h4"); h4c.textContent = "Test and improve";
  const test = document.createElement("p"); test.textContent = m.test;
  const button = document.createElement("button"); button.className = "button soft"; button.textContent = done ? "Completed ✓" : "Mark mission complete"; button.disabled = done;
  button.addEventListener("click", () => { state.completedMissions.push(index); saveState(); renderMissions(); renderMissionDetail(index); });
  detail.append(label,h3,challenge,h4a,materials,h4b,ul,h4c,test,button);
}

$("testForm").addEventListener("submit", event => {
  event.preventDefault(); const data = Object.fromEntries(new FormData(event.currentTarget));
  state.testPlans.unshift({...data,date:new Date().toISOString()}); saveState(); renderLatestTest(); event.currentTarget.reset();
});
function renderLatestTest() {
  const item = state.testPlans[0];
  $("latestTest").textContent = item ? `Saved ${formatDate(item.date)}: “${item.question}” Change: ${item.change}. Measure: ${item.measure}.` : "No test plan saved yet.";
}

$("iterationForm").addEventListener("submit", event => {
  event.preventDefault(); const data = Object.fromEntries(new FormData(event.currentTarget));
  state.iterations.unshift({...data,date:new Date().toISOString()}); event.currentTarget.reset(); saveState(); renderIterations();
});
function renderIterations() {
  const box = $("iterationList"); box.innerHTML = "";
  if (!state.iterations.length) { box.innerHTML = '<div class="empty-state">No iterations recorded yet. A safe failure plus a thoughtful change belongs here.</div>'; return; }
  state.iterations.forEach((item,index) => box.appendChild(savedItem(item.project, `Expected: ${item.expected}`, `Observed: ${item.actual} Next change: ${item.change}`, "iteration", index)));
}

document.querySelectorAll(".play-tab").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".play-tab").forEach(tab => tab.classList.remove("active")); button.classList.add("active");
  currentPlay = button.dataset.play; scenarioIndex = 0; renderScenario();
}));
function renderScenario() {
  const item = scenarios[currentPlay][scenarioIndex % scenarios[currentPlay].length];
  const names = {user:"User-testing challenge",compute:"Computational-thinking challenge",ethics:"Ethical-design dilemma"};
  $("scenarioType").textContent = names[currentPlay]; $("scenarioQuestion").textContent = item.q;
  $("scenarioFeedback").classList.add("hidden"); $("nextScenario").classList.add("hidden");
  const options = $("scenarioOptions"); options.innerHTML = "";
  item.o.forEach((text,index) => {
    const button=document.createElement("button"); button.className="scenario-option"; button.textContent=text;
    button.addEventListener("click", () => answerScenario(index)); options.appendChild(button);
  });
}
function answerScenario(choice) {
  const item = scenarios[currentPlay][scenarioIndex % scenarios[currentPlay].length];
  [...$("scenarioOptions").children].forEach((button,index) => { button.disabled=true; if(index===item.a) button.classList.add("correct"); if(index===choice && choice!==item.a) button.classList.add("wrong"); });
  if (choice === item.a) { state.scenarioWins++; saveState(); }
  $("scenarioFeedback").textContent = `${choice===item.a ? "Good judgement. " : "Think again. "}${item.e}`;
  $("scenarioFeedback").classList.remove("hidden"); $("nextScenario").classList.remove("hidden");
}
$("nextScenario").addEventListener("click", () => { scenarioIndex = (scenarioIndex+1) % scenarios[currentPlay].length; renderScenario(); });

$("pitchForm").addEventListener("submit", event => {
  event.preventDefault(); const d=Object.fromEntries(new FormData(event.currentTarget));
  if (Object.values(d).some(value => safe(value).length < 3)) return;
  pitchText = `I noticed that ${safe(d.problem)}. This affects ${safe(d.user)}. My evidence is ${safe(d.evidence)}. My idea is ${safe(d.idea)}. I would test it by ${safe(d.test)}.`;
  $("pitchOutput").textContent = pitchText; $("savePitch").classList.remove("hidden");
});
$("savePitch").addEventListener("click", () => { if (!pitchText) return; state.pitches.push({text:pitchText,date:new Date().toISOString()}); saveState(); $("savePitch").textContent="Pitch saved ✓"; $("savePitch").disabled=true; });
function displayTimer() { $("pitchTimer").textContent = `${String(Math.floor(timerSeconds/60)).padStart(2,"0")}:${String(timerSeconds%60).padStart(2,"0")}`; }
$("timerToggle").addEventListener("click", () => {
  if (timerHandle) { clearInterval(timerHandle); timerHandle=null; $("timerToggle").textContent="Continue"; return; }
  $("timerToggle").textContent="Pause";
  timerHandle=setInterval(() => { timerSeconds--; displayTimer(); if(timerSeconds<=0){clearInterval(timerHandle);timerHandle=null;$("timerToggle").textContent="Time!";$("timerToggle").disabled=true;} },1000);
});
$("timerReset").addEventListener("click", () => { clearInterval(timerHandle); timerHandle=null; timerSeconds=90; displayTimer(); $("timerToggle").disabled=false; $("timerToggle").textContent="Start timer"; });

function renderRubric() {
  const box=$("rubric"); box.innerHTML="";
  rubricSkills.forEach(([name,description]) => {
    const value=state.rubric[name] || 1; const row=document.createElement("label"); row.className="rubric-row";
    row.innerHTML=`<span class="rubric-top"><span>${name}</span><span class="rubric-value">${value}/4</span></span><small>${description}</small><input type="range" min="1" max="4" step="1" value="${value}" aria-label="${name} self-rating">`;
    const input=row.querySelector("input"); input.addEventListener("input", () => { row.querySelector(".rubric-value").textContent=`${input.value}/4`; state.rubric[name]=Number(input.value); saveState(); }); box.appendChild(row);
  });
}
function renderPassportSummary() {
  const box=$("passportSummary"); if(!box) return;
  const ratings=rubricSkills.map(([name]) => ({name,value:state.rubric[name]||1})).sort((a,b)=>a.value-b.value);
  const weakest=ratings[0]; const total=state.completedReps.length+state.problems.length+state.completedMissions.length+state.iterations.length+state.testPlans.length+state.pitches.length;
  box.innerHTML=`<strong>${total} portfolio activities recorded.</strong><br>Your next recommended muscle is <strong>${weakest.name}</strong>. Choose one activity above that exercises it and collect evidence of improvement.`;
}

$("printPassport").addEventListener("click", () => window.print());
$("downloadPassport").addEventListener("click", () => {
  const blob=new Blob([JSON.stringify({exported:new Date().toISOString(),...state},null,2)],{type:"application/json"}); const url=URL.createObjectURL(blob); const link=document.createElement("a"); link.href=url; link.download="atl-innovation-passport.json"; link.click(); URL.revokeObjectURL(url);
});
$("resetProgress").addEventListener("click", () => {
  if (!confirm("Reset all Innovation Gym progress saved in this browser? This cannot be undone.")) return;
  localStorage.removeItem(STORAGE_KEY); state={...defaultState,completedReps:[],problems:[],completedMissions:[],testPlans:[],iterations:[],pitches:[],rubric:{}}; renderAll();
});

function renderAll() {
  renderRep(); renderProblems(); renderMissions(); renderLatestTest(); renderIterations(); renderScenario(); renderRubric(); updateDashboard(); displayTimer();
}
renderAll();
