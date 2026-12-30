/* =====================  EDITA AQUÍ  =====================
   Para añadir una pregunta, copia una plantilla y pégala en PREGUNTAS.
   Para quitarla, borra su bloque. Cada "id" debe ser único
   (el analizador lo usa para juntar respuestas).
   obligatorio: true = hay que responder; false = se puede saltar
   (si no lo pones, cuenta como true).

   PLANTILLA 1: CHECKBOX (varias respuestas)
   { id: "extras", tipo: "checkbox", obligatorio: true,
     texto: "¿Qué te gusta?",
     opciones: ["A", "B", "C"] },

   PLANTILLA 2: SELECCIÓN ÚNICA (círculos)
   { id: "color", tipo: "unica", obligatorio: true,
     texto: "¿Cuál prefieres?",
     opciones: ["A", "B", "C"] },

   PLANTILLA 3: SLIDER
   { id: "tamano", tipo: "slider", obligatorio: true,
     texto: "¿De qué tamaño?",
     min: 0, max: 100,
     descripciones: ["pequeño", "mediano", "grande"] },
  
  OR THIS  
  { id: "gustos", tipo: "slider", obligatorio: true,
  texto: "Valora esto",
  descripciones: ["poco", "normal", "mucho"],
  sliders: [
    { subtitulo: "Combate" },
    { subtitulo: "Historia", descripciones: ["corta", "larga"] },
  ] },
   ======================================================== */

const TITULO = "Vore form";
const PREGUNTAS = [
    {
        id: "pred_gender", tipo: "checkbox", texto: "What gender of pred do you like?",
        opciones: ["Male", "Female", "Non-Binary", "Femboy", "Tomboy"],
        obligatorio: false,
        help: "Skip if you are not a prey"
    },
    {
        id: "prey_gender", tipo: "checkbox", texto: "What gender of prey do you like?",
        opciones: ["Male", "Female", "Non-Binary", "Femboy", "Tomboy"],
        obligatorio: false,
        help: "Skip if you are not a pred"
    },
    {
        id: "brat_pred", tipo: "checkbox", obligatorio: false,
        texto: "How mean should your pred be?",
        opciones: ["Nicest of them all", "Nicer", "Nice", "Neutral", "Tease", "Mean", "Extra mean", "VERY mean", "Doesn't even care about you"],
        help: "Skip if you aren't prey, multiple choices allowed"
    },
    {
        id: "domination", tipo: "unica", obligatorio: true,
        texto: "In a pred-prey relationship, who should be the dominant side?",
        opciones: ["The pred", "Both", "The prey"]
    },
    {
        id: "digestion_types", tipo: "checkbox", obligatorio: true,
        texto: "What about digestion?",
        opciones: [
            "Digest me please!",
            "I'm only food",
            "Melt me slowly",
            "Digest me but only when I'm in mood",
            "I rather not get digested",
            "Sometimes safe, sometimes digestion",
            "I like staying a long time before digestion",
            "Don't digest me at all",
            "Keep me inside the whole day",
            "Keep me inside forever please",
            "Healing digestion"
        ],
        help: "Implies both to a prey and from a pred"
    },
    {
        id: "other_prey", tipo: "unica", obligatorio: true,
        texto: "Multiple prey?",
        opciones: [
            "All of them are welcome!",
            "The pred can have other prey but I don't want to share a belly with anyone / I don't want all at the same time",
            "Is okay if there's at maximum 2 prey / One more prey with me",
            "I want the belly for myself!"
        ],
        help: "In case of pred, how many you have inside, in prey, how many other prey you share your pred's belly with"
    },
    {
        id: "vore_predators", tipo: "slider", obligatorio: false,
        texto: "Predator preferences?",
        descripciones: ["Get it away", "Not my thing", "Somewhat dislike it", "Neutral", "Somewhat like it", "Like it a lot", "Obsessed with it"],
        sliders: [
            { subtitulo: "Feral predators" },
            { subtitulo: "Human predators" },
            { subtitulo: "Furry predators" },
            { subtitulo: "Monster predators" }
        ],
        help: "If not prey, skip"
    },
    {
        id: "vore_prey", tipo: "slider", obligatorio: false,
        texto: "Your kind of prey?",
        descripciones: ["Get it away", "Not my thing", "Somewhat dislike it", "Neutral", "Somewhat like it", "Like it a lot", "Obsessed with it"],
        sliders: [
            { subtitulo: "Feral prey" },
            { subtitulo: "Human prey" },
            { subtitulo: "Furry prey" },
            { subtitulo: "Monster prey" }
        ],
        help: "If not pred, skip"
    },
    {
        id: "relation_size", tipo: "slider", obligatorio: true,
        texto: "Prey-Pred relative size?",
        descripciones: [
            "Micro prey",
            "Tiny prey",
            "Small prey",
            "Half size prey",
            "Slightly smaller prey",
            "Same size",
            "Slightly smaller pred",
            "Half size pred",
            "Small pred",
            "Tiny pred",
            "Micro pred"
        ]
    },
    {
        id: "vore_variations", tipo: "slider", obligatorio: true,
        texto: "Vore variations",
        descripciones: ["Get it away", "Not my thing", "Somewhat dislike it", "Neutral", "Somewhat like it", "Like it a lot", "Obsessed with it"],
        sliders: [
            { subtitulo: "Oral vore" },
            { subtitulo: "Anal vore" },
            { subtitulo: "Cock vore" },
            { subtitulo: "Tail vore" },
            { subtitulo: "Unbirth" },
            { subtitulo: "Breast vore" },
            { subtitulo: "Soul vore" },
            { subtitulo: "Absorption vore" }
        ]
    },
    {
        id: "scat", tipo: "unica", obligatorio: true,
        texto: "How do you feel about scat?",
        opciones: [
            "Everything, poop, bones, pee",
            "Shit only (includes non-poop elements, such as shitting ice-cream or the prey's soul)",
            "Bones only",
            "A bone every now and then",
            "Nothing, all clean"
        ],
        help: "This doesn't contemplate tf, such as cum tf from cock vore"
    }
];

const respuestas = {};
const falta = p => p.obligatorio !== false && !hecha(p);
let actual = 0;
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...hijos) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...hijos);
    return n;
};
// Divide el rango en partes iguales, una por descripción
const describir = (p, v) => {
    const d = p.descripciones || [];
    const i = Math.floor((v - p.min) / (p.max - p.min) * d.length);
    return d[Math.min(i, d.length - 1)] || "";
};

function progreso() {
    const hechas = PREGUNTAS.filter(hecha).length;
    $("barra").max = PREGUNTAS.length;
    $("barra").value = hechas;
    $("estado").textContent = `${hechas} answered, ${PREGUNTAS.length - hechas} left`;
    $("siguiente").disabled = falta(PREGUNTAS[actual]);
}

// Muestra solo la pregunta actual
function mostrar() {
    [...$("preguntas").children].forEach((caja, i) => caja.hidden = i !== actual);
    $("anterior").hidden = actual === 0;
    $("siguiente").textContent = actual === PREGUNTAS.length - 1 ? "Export answers" : "Next";
    progreso();
}

const MODULOS = {
    checkbox: (p, caja) => opciones(p, caja, "checkbox"),
    unica: (p, caja) => opciones(p, caja, "radio"),
    slider: (p, caja) => {
        listaSliders(p).forEach((c, i) => {
            const desc = el("div", { className: "desc" });
            const num = el("div", { className: "num", textContent: "Move or tap the slider to answer" });
            const barra = el("input", { type: "range", min: c.min, max: c.max });
            barra.value = (c.min + c.max) / 2;
            barra.setAttribute("aria-label", c.subtitulo || p.texto);
            desc.textContent = describir(c, +barra.value);
            barra.oninput = barra.onclick = () => {
                const v = +barra.value;
                (respuestas[p.id] ??= {})[i] = v;
                desc.textContent = describir(c, v);
                num.textContent = `${v} / ${c.max}`;
                progreso();
            };
            if (c.subtitulo) caja.append(el("h3", { textContent: c.subtitulo }));
            caja.append(desc, barra, num);
        });
    }
};

// Un slider suelto o la lista "sliders"; heredan lo que no tengan
function listaSliders(p) {
    return (p.sliders || [{}]).map(c => ({
        min: c.min ?? p.min ?? 0,
        max: c.max ?? p.max ?? 100,
        descripciones: c.descripciones ?? p.descripciones,
        subtitulo: c.subtitulo,
        id: c.id ?? c.subtitulo
    }));
}

function hecha(p) {
    if (p.tipo !== "slider") return respuestas[p.id] !== undefined;
    return listaSliders(p).every((_, i) => respuestas[p.id]?.[i] !== undefined);
}

function exportarPregunta(p) {
    if (p.tipo !== "slider") return { ...p, respuesta: respuestas[p.id] ?? null };
    return listaSliders(p).map((c, i) => ({
        id: p.sliders ? `${p.id}.${c.id ?? i}` : p.id,
        tipo: "slider",
        texto: c.subtitulo ? `${p.texto} - ${c.subtitulo}` : p.texto,
        min: c.min, max: c.max, descripciones: c.descripciones,
        respuesta: respuestas[p.id]?.[i] ?? null
    }));
}

function opciones(p, caja, tipo) {
    p.opciones.forEach(texto => {
        const input = el("input", { type: tipo, name: p.id, value: texto });
        input.onchange = () => {
            const marcadas = [...caja.querySelectorAll("input:checked")].map(i => i.value);
            if (!marcadas.length) delete respuestas[p.id];
            else respuestas[p.id] = tipo === "radio" ? marcadas[0] : marcadas;
            progreso();
        };
        caja.append(el("label", {}, input, texto));
    });
}

document.title = $("titulo").textContent = TITULO;
PREGUNTAS.forEach(p => {
    const caja = el("fieldset", {}, el("legend", { textContent: p.texto }));
    caja.append(el("div", { className: "tag", textContent: p.obligatorio === false ? "Optional" : "Required" }));
    if (Object.hasOwn(p, "help")) {
        t = document.createElement("div")
        t.textContent = p.help
        t.id = "help_text"
        caja.append(t)
    }
    MODULOS[p.tipo](p, caja);
    $("preguntas").append(caja);
});
mostrar();

$("anterior").onclick = () => { actual--; mostrar(); };
$("siguiente").onclick = () => {
    if (actual < PREGUNTAS.length - 1) { actual++; mostrar(); return; }
    // Si falta alguna, salta a ella en vez de exportar
    const pendiente = PREGUNTAS.findIndex(falta);
    if (pendiente >= 0) { actual = pendiente; mostrar(); return; }
    exportar();
};

function exportar() {
    const datos = {
        formulario: TITULO,
        fecha: new Date().toISOString(),
        respuestas: PREGUNTAS.flatMap(exportarPregunta)
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(datos, null, 2)], { type: "application/json" }));
    el("a", { href: url, download: `answers_${Date.now()}.json` }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}