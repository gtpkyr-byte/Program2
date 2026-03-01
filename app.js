const missions = [
  {
    id: 0,
    title: "Misión 0 · Inicio rápido",
    time: "2-3 min",
    objective: "Conocer la dinámica: escribir, probar, leer feedback y avanzar.",
    starter: `// Bienvenida 👋\n// Esta clase simula Arduino UNO por reglas.\n// Escribe código, presiona Ejecutar y observa el simulador.\n\nvoid setup() {\n  // preparación\n}\n\nvoid loop() {\n  // repetición\n}`,
    checklist: ["Leer cómo se usa", "Ejecutar una vez", "Entender barra de progreso"],
    validate: () => ({ ok: true, missing: [] }),
    hints: ["Presiona Ejecutar aunque no cambies nada."],
    explain: "setup() corre una sola vez. loop() corre sin parar. Hoy practicarás estas dos partes todo el tiempo.",
  },
  {
    id: 1,
    title: "Misión 1 · Anatomía del sketch",
    time: "8-10 min",
    objective: "Identificar comentarios, llaves y estructura general.",
    quiz: [
      { q: "¿Qué hace setup()?", a: "Se ejecuta una vez" },
      { q: "¿Qué hace loop()?", a: "Se repite" },
      { q: "¿Para qué sirve // comentario?", a: "Explicar sin ejecutar" },
    ],
    starter: `// Completa este mini ejemplo con un comentario útil\nvoid setup() {\n  // inicia aquí\n}\n\nvoid loop() {\n  // se repite\n}`,
    checklist: ["Existe setup()", "Existe loop()", "Hay al menos 1 comentario //"],
    validate: code => {
      const missing = [];
      if (!/void\s+setup\s*\(/.test(code)) missing.push("Falta la función setup().");
      if (!/void\s+loop\s*\(/.test(code)) missing.push("Falta la función loop().");
      if (!/\/\//.test(code)) missing.push("Agrega al menos un comentario con //.");
      return { ok: missing.length === 0, missing };
    },
    hints: ["Busca que aparezcan exactamente setup() y loop().", "Escribe una línea que empiece con // para comentar."],
    explain: "Las llaves { } marcan bloques. setup() prepara pines y configuración. loop() contiene el comportamiento repetitivo.",
  },
  {
    id: 2,
    title: "Misión 2 · setup() y pinMode",
    time: "8-10 min",
    objective: "Configurar pin 13 como salida dentro de setup().",
    starter: `void setup() {\n  // Escribe aquí: pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n}`,
    checklist: ["setup() existe", "pinMode(13, OUTPUT) está en setup()", "Comprender por qué no va en loop()"],
    validate: code => {
      const missing = [];
      const s = getBlock(code, "setup");
      if (!s) missing.push("No se detecta setup() completo con llaves.");
      if (!/pinMode\s*\(\s*13\s*,\s*OUTPUT\s*\)/.test(s || "")) missing.push("Dentro de setup() falta pinMode(13, OUTPUT).",);
      return { ok: missing.length === 0, missing };
    },
    hints: ["pinMode configura el rol del pin. Debe ir en setup() porque se define una vez."],
    explain: "pinMode indica si un pin será OUTPUT o INPUT. Se coloca en setup() porque no necesitas reconfigurarlo cada ciclo.",
  },
  {
    id: 3,
    title: "Misión 3 · Blink con loop",
    time: "10 min",
    objective: "Crear un parpadeo funcional con digitalWrite y delay.",
    starter: `void setup() {\n  pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n  // Completa: encender, esperar, apagar, esperar\n}`,
    checklist: ["digitalWrite(13, HIGH)", "digitalWrite(13, LOW)", "Al menos dos delay(...)"],
    validate: code => {
      const missing = [];
      const l = getBlock(code, "loop") || "";
      if (!/digitalWrite\s*\(\s*13\s*,\s*HIGH\s*\)/.test(l)) missing.push("Falta encender LED: digitalWrite(13, HIGH).",);
      if (!/digitalWrite\s*\(\s*13\s*,\s*LOW\s*\)/.test(l)) missing.push("Falta apagar LED: digitalWrite(13, LOW).",);
      if ((l.match(/delay\s*\(/g) || []).length < 2) missing.push("Incluye dos pausas delay(...).",);
      return { ok: missing.length === 0, missing };
    },
    hints: ["Secuencia mínima: HIGH -> delay -> LOW -> delay."],
    explain: "loop() repite: encender y apagar. delay(ms) pausa en milisegundos; 1000 = 1 segundo.",
  },
  {
    id: 4,
    title: "Misión 4 · Constantes y variables",
    time: "8-10 min",
    objective: "Usar const int LED = 13 para código más claro.",
    starter: `const int LED = 13;\n\nvoid setup() {\n  pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(500);\n  digitalWrite(13, LOW);\n  delay(500);\n}`,
    checklist: ["Existe const int LED = 13", "pinMode usa LED", "digitalWrite usa LED"],
    validate: code => {
      const missing = [];
      if (!/const\s+int\s+LED\s*=\s*13\s*;/.test(code)) missing.push("Declara: const int LED = 13;",);
      if (!/pinMode\s*\(\s*LED\s*,\s*OUTPUT\s*\)/.test(code)) missing.push("Usa LED en pinMode(LED, OUTPUT).",);
      if (!/digitalWrite\s*\(\s*LED\s*,\s*(HIGH|LOW)\s*\)/.test(code)) missing.push("Usa LED en digitalWrite(LED, ...).",);
      return { ok: missing.length === 0, missing };
    },
    hints: ["Reemplaza cada 13 por LED para evitar números mágicos."],
    explain: "Una constante evita repetir números. Si cambias el pin luego, editas un solo lugar.",
  },
  {
    id: 5,
    title: "Misión 5 · Entrada digital con botón",
    time: "8-10 min",
    objective: "Leer botón (pin 2) y controlar LED según estado.",
    starter: `const int LED = 13;\nconst int BTN = 2;\n\nvoid setup() {\n  pinMode(LED, OUTPUT);\n  pinMode(BTN, INPUT);\n}\n\nvoid loop() {\n  int estado = digitalRead(BTN);\n  // Si está presionado, LED ON; si no, OFF\n}`,
    checklist: ["pinMode(BTN, INPUT)", "digitalRead(BTN)", "Condición if + digitalWrite"],
    validate: code => {
      const missing = [];
      if (!/pinMode\s*\(\s*BTN\s*,\s*INPUT\s*\)/.test(code)) missing.push("Configura el botón: pinMode(BTN, INPUT).",);
      if (!/digitalRead\s*\(\s*BTN\s*\)/.test(code)) missing.push("Falta leer botón con digitalRead(BTN).",);
      if (!/if\s*\(.+\)/.test(code)) missing.push("Agrega una condición if (...).",);
      if ((code.match(/digitalWrite\s*\(\s*LED\s*,/g) || []).length < 2) missing.push("Usa digitalWrite para ON y OFF según el botón.",);
      return { ok: missing.length === 0, missing };
    },
    hints: ["Puedes usar: if (estado == HIGH) { ... } else { ... }"],
    explain: "digitalRead devuelve HIGH o LOW. Eso permite reaccionar a botones y sensores digitales.",
  },
  {
    id: 6,
    title: "Misión 6 · Mini reto final (semáforo)",
    time: "8-10 min",
    objective: "Secuencia de 3 LEDs (13 rojo, 12 amarillo, 11 verde) con setup+loop correctos.",
    starter: `const int ROJO = 13;\nconst int AMARILLO = 12;\nconst int VERDE = 11;\n\nvoid setup() {\n  // Configura los 3 pines como OUTPUT\n}\n\nvoid loop() {\n  // Patrón básico: verde -> amarillo -> rojo\n}`,
    checklist: ["3 pinMode en setup", "En loop hay secuencia de digitalWrite", "Incluye delay entre estados"],
    validate: code => {
      const missing = [];
      const s = getBlock(code, "setup") || "";
      const l = getBlock(code, "loop") || "";
      if ((s.match(/pinMode\s*\(/g) || []).length < 3) missing.push("Configura los 3 LED con pinMode(..., OUTPUT).",);
      if ((l.match(/digitalWrite\s*\(/g) || []).length < 5) missing.push("Crea una secuencia visible con varios digitalWrite.",);
      if ((l.match(/delay\s*\(/g) || []).length < 3) missing.push("Agrega delay entre cambios de luces.",);
      return { ok: missing.length === 0, missing };
    },
    hints: ["Enciende uno a la vez: apaga los demás antes de avanzar."],
    explain: "¡Reto integrador! Usas setup, loop, constantes, digitalWrite y delay para una secuencia completa.",
  },
  {
    id: 7,
    title: "Bonus · PWM con analogWrite",
    time: "extra",
    objective: "Introducción opcional al brillo con PWM (pin 11).",
    starter: `const int LEDPWM = 11;\n\nvoid setup() {\n  pinMode(LEDPWM, OUTPUT);\n}\n\nvoid loop() {\n  analogWrite(LEDPWM, 40);\n  delay(500);\n  analogWrite(LEDPWM, 200);\n  delay(500);\n}`,
    checklist: ["Usar analogWrite(pin, valor)", "Valor entre 0 y 255"],
    validate: code => ({ ok: /analogWrite\s*\(/.test(code), missing: /analogWrite\s*\(/.test(code) ? [] : ["Agrega analogWrite(LEDPWM, valor)."] }),
    hints: ["analogWrite usa valores 0..255 para brillo PWM."],
    explain: "PWM simula voltaje variable con pulsos rápidos. No es analógico real, pero controla brillo o velocidad.",
  },
];

const state = JSON.parse(localStorage.getItem("arduinoClassState") || "{}");
state.currentMission = state.currentMission ?? 0;
state.points = state.points ?? 0;
state.completed = state.completed ?? {};
state.badges = state.badges ?? [];
state.teacherMode = false;
state.hintLevel = 0;
state.buttonPressed = false;
state.runtimeTimer = null;

const el = id => document.getElementById(id);
const missionList = el("missionList");
const codeEditor = el("codeEditor");

function save() {
  localStorage.setItem("arduinoClassState", JSON.stringify({
    currentMission: state.currentMission,
    points: state.points,
    completed: state.completed,
    badges: state.badges,
  }));
}

function getBlock(code, name) {
  const re = new RegExp(`void\\s+${name}\\s*\\(\\s*\\)\\s*\\{([\\s\\S]*?)\\}`, "m");
  return code.match(re)?.[1] || "";
}

function showToast(msg) {
  const t = el("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1700);
}

function renderMissionList() {
  missionList.innerHTML = "";
  missions.forEach((m, i) => {
    const li = document.createElement("li");
    li.className = `${i === state.currentMission ? "active" : ""} ${state.completed[m.id] ? "done" : ""}`;
    li.textContent = `${m.title}`;
    li.onclick = () => {
      state.currentMission = i;
      state.hintLevel = 0;
      render();
    };
    missionList.appendChild(li);
  });
}

function renderChecklist(mission) {
  el("checklist").innerHTML = mission.checklist.map(c => `<li>⬜ ${c}</li>`).join("");
}

function renderQuiz(mission) {
  const qc = el("quizContainer");
  if (!mission.quiz) {
    qc.classList.add("hidden");
    qc.innerHTML = "";
    return;
  }
  qc.classList.remove("hidden");
  qc.innerHTML = mission.quiz.map((q, i) => `
    <div class="quiz-q">
      <strong>${i + 1}) ${q.q}</strong><br>
      <button data-a="${q.a}">Ver respuesta</button>
      <span class="quiz-a"></span>
    </div>
  `).join("");
  qc.querySelectorAll("button").forEach(btn => btn.onclick = () => btn.nextElementSibling.textContent = ` ${btn.dataset.a}`);
}

function renderBadges() {
  const defaultBadges = [
    { id: "inicio", name: "🚀 Inicio" },
    { id: "blink", name: "💡 Blink" },
    { id: "entrada", name: "🔘 Entrada" },
    { id: "final", name: "🏁 Final" },
  ];
  el("badgesContainer").innerHTML = defaultBadges
    .filter(b => state.badges.includes(b.id))
    .map(b => `<span class="badge">${b.name}</span>`).join("") || "<span class='badge'>Aún sin insignias</span>";
}

function render() {
  const mission = missions[state.currentMission];
  renderMissionList();
  renderChecklist(mission);
  renderQuiz(mission);
  renderBadges();
  el("missionTitle").textContent = mission.title;
  el("missionTime").textContent = mission.time;
  el("missionObjective").textContent = `Objetivo: ${mission.objective}`;
  el("lineExplain").textContent = mission.explain;
  if (!codeEditor.dataset.mission || Number(codeEditor.dataset.mission) !== mission.id) {
    codeEditor.value = mission.starter;
    codeEditor.dataset.mission = String(mission.id);
  }
  const pct = Math.round((Object.keys(state.completed).length / (missions.length - 1)) * 100);
  el("progressText").textContent = `${Math.min(pct, 100)}%`;
  el("pointsText").textContent = `${state.points} pts`;
  el("progressFill").style.width = `${Math.min(pct, 100)}%`;
  el("resetProgressBtn").classList.toggle("hidden", !state.teacherMode);
}

function parsePinToken(token, consts) {
  token = token.trim();
  if (/^\d+$/.test(token)) return Number(token);
  return consts[token] ?? null;
}

function extractRuntime(code) {
  const setup = getBlock(code, "setup");
  const loop = getBlock(code, "loop");
  const consts = {};
  [...code.matchAll(/const\s+int\s+(\w+)\s*=\s*(\d+)\s*;/g)].forEach(m => consts[m[1]] = Number(m[2]));

  const pinMode = [...setup.matchAll(/pinMode\s*\(([^,]+),\s*(OUTPUT|INPUT)\s*\)/g)].map(m => ({ pin: parsePinToken(m[1], consts), mode: m[2] }));
  const writes = [...loop.matchAll(/digitalWrite\s*\(([^,]+),\s*(HIGH|LOW)\s*\)/g)].map(m => ({ pin: parsePinToken(m[1], consts), state: m[2] }));
  const delays = [...loop.matchAll(/delay\s*\((\d+)\s*\)/g)].map(m => Number(m[1]));
  const analogs = [...loop.matchAll(/analogWrite\s*\(([^,]+),\s*(\d+)\s*\)/g)].map(m => ({ pin: parsePinToken(m[1], consts), value: Number(m[2]) }));

  const usesRead = /digitalRead\s*\(([^)]+)\)/.test(loop);
  const readPinName = loop.match(/digitalRead\s*\(([^)]+)\)/)?.[1] || "2";
  const readPin = parsePinToken(readPinName, consts) ?? 2;

  return { pinMode, writes, delays, analogs, usesRead, readPin };
}

function setLed(pin, on, pwm = null) {
  const map = { 13: "led13", 12: "led12", 11: "led11" };
  const led = el(map[pin]);
  if (!led) return;
  if (pwm !== null) {
    const alpha = Math.max(0.15, Math.min(1, pwm / 255));
    led.classList.add("on");
    led.style.opacity = `${alpha}`;
  } else {
    led.style.opacity = "1";
    led.classList.toggle("on", on);
  }
}

function runSimulation(code) {
  clearInterval(state.runtimeTimer);
  setLed(13, false); setLed(12, false); setLed(11, false);
  const rt = extractRuntime(code);

  if (rt.usesRead) {
    const pressed = state.buttonPressed ? "HIGH" : "LOW";
    const ifHigh = /if\s*\([^)]*(estado|digitalRead\s*\([^)]*\))\s*==\s*HIGH[^)]*\)[\s\S]*?digitalWrite\s*\(\s*LED\s*,\s*HIGH\s*\)/.test(code);
    if (rt.readPin === 2) setLed(13, pressed === "HIGH" ? ifHigh : !ifHigh);
    el("simStatus").textContent = `Leyendo botón pin ${rt.readPin}: ${pressed}.`;
    return;
  }

  if (rt.writes.length) {
    let i = 0;
    const steps = rt.writes.map((w, idx) => ({ ...w, wait: rt.delays[idx] || 400 }));
    state.runtimeTimer = setInterval(() => {
      const step = steps[i % steps.length];
      setLed(step.pin, step.state === "HIGH");
      el("simStatus").textContent = `digitalWrite(${step.pin}, ${step.state})`;
      i++;
    }, Math.max(120, steps[0].wait));
    return;
  }

  if (rt.analogs.length) {
    let i = 0;
    state.runtimeTimer = setInterval(() => {
      const a = rt.analogs[i % rt.analogs.length];
      setLed(a.pin, true, a.value);
      el("simStatus").textContent = `analogWrite(${a.pin}, ${a.value})`;
      i++;
    }, 500);
    return;
  }

  el("simStatus").textContent = "No se detectó patrón ejecutable todavía.";
}

function runValidation() {
  const mission = missions[state.currentMission];
  const code = codeEditor.value;
  const result = mission.validate(code);
  runSimulation(code);

  if (!result.ok) {
    el("feedback").innerHTML = `Aún no pasa ✅<br>• ${result.missing.join("<br>• ")}`;
    return;
  }

  el("feedback").textContent = "¡Excelente! Misión completada. Sigue con la siguiente.";
  if (!state.completed[mission.id]) {
    state.completed[mission.id] = true;
    state.points += 100;
    if (mission.id === 0) state.badges.push("inicio");
    if (mission.id === 3) state.badges.push("blink");
    if (mission.id === 5) state.badges.push("entrada");
    if (mission.id === 6) state.badges.push("final");
    state.badges = [...new Set(state.badges)];
    showToast("🎉 +100 pts");
  }
  save();
  render();
}

el("runBtn").onclick = runValidation;
el("hintBtn").onclick = () => {
  const mission = missions[state.currentMission];
  const hint = mission.hints[Math.min(state.hintLevel, mission.hints.length - 1)];
  state.hintLevel++;
  el("feedback").textContent = `Pista: ${hint}`;
};
el("explainBtn").onclick = () => {
  const code = codeEditor.value;
  const lines = [];
  if (/void\s+setup/.test(code)) lines.push("setup(): se ejecuta una sola vez al iniciar.");
  if (/void\s+loop/.test(code)) lines.push("loop(): repite continuamente el comportamiento.");
  if (/pinMode\s*\(/.test(code)) lines.push("pinMode: define un pin como INPUT u OUTPUT.");
  if (/digitalWrite\s*\(/.test(code)) lines.push("digitalWrite: pone un pin en HIGH (encendido) o LOW (apagado).");
  if (/digitalRead\s*\(/.test(code)) lines.push("digitalRead: lee estado digital de un botón/sensor.");
  if (/delay\s*\(/.test(code)) lines.push("delay(ms): pausa en milisegundos.");
  if (/analogWrite\s*\(/.test(code)) lines.push("analogWrite PWM: brillo/velocidad con valores 0..255.");
  if (/\/\//.test(code)) lines.push("// comentario: ayuda a humanos, no se ejecuta.");
  el("lineExplain").innerHTML = lines.join("<br>") || "No detecté patrones aún. Intenta con setup(), loop(), pinMode...";
};
el("nextBtn").onclick = () => {
  state.currentMission = Math.min(missions.length - 1, state.currentMission + 1);
  state.hintLevel = 0;
  render();
};

el("simButton").onclick = () => {
  state.buttonPressed = !state.buttonPressed;
  el("simButton").textContent = `Botón digital (pin 2): ${state.buttonPressed ? "PRESIONADO" : "NO presionado"}`;
  runSimulation(codeEditor.value);
};

el("teacherModeBtn").onclick = () => {
  state.teacherMode = true;
  el("teacherModeBtn").classList.add("active");
  el("studentModeBtn").classList.remove("active");
  render();
};
el("studentModeBtn").onclick = () => {
  state.teacherMode = false;
  el("studentModeBtn").classList.add("active");
  el("teacherModeBtn").classList.remove("active");
  render();
};
el("resetProgressBtn").onclick = () => {
  localStorage.removeItem("arduinoClassState");
  state.currentMission = 0; state.points = 0; state.completed = {}; state.badges = []; state.hintLevel = 0;
  showToast("Progreso reiniciado");
  render();
};

render();
