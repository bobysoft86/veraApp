"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Tab = "plan" | "registro" | "guia";
type Meal = "Comida" | "Cena";
type Texture = "Machacado" | "Cuchara" | "Trozos blandos" | "Mixto";

type PlanDay = {
  id: string;
  day: number;
  title: string;
  detail: string;
  meal: string;
  allergen?: string;
};

type WeekPlan = {
  number: number;
  title: string;
  subtitle: string;
  days: PlanDay[];
};

type FoodRecord = {
  id: string;
  date: string;
  food: string;
  meal: Meal;
  texture: Texture;
  reaction: string;
  note: string;
};

const weekPlans: WeekPlan[] = [
  {
    number: 1,
    title: "Explorar",
    subtitle: "Una comida tranquila al día",
    days: [
      { id: "w1d1", day: 1, title: "Patata y calabacín", detail: "Machacado + bastón muy blando", meal: "Comida" },
      { id: "w1d2", day: 2, title: "Brócoli y patata", detail: "Puré grueso + florete cocido", meal: "Comida" },
      { id: "w1d3", day: 3, title: "Lenteja roja, patata y AOVE", detail: "Machacado espeso o cuchara precargada", meal: "Comida" },
      { id: "w1d4", day: 4, title: "Lenteja y pera madura", detail: "Repetición + gajo de pera muy blando", meal: "Comida" },
      { id: "w1d5", day: 5, title: "Pollo, calabacín y patata", detail: "Triturado grueso + tira muy tierna", meal: "Comida" },
      { id: "w1d6", day: 6, title: "Aguacate y patata", detail: "Machacado + gajo fácil de agarrar", meal: "Comida" },
      { id: "w1d7", day: 7, title: "Favorito de la semana", detail: "Repetir sin introducir nada nuevo", meal: "Comida" },
    ],
  },
  {
    number: 2,
    title: "Huevo y dos comidas",
    subtitle: "Añadir una cena opcional",
    days: [
      { id: "w2d1", day: 8, title: "Huevo bien cocinado y patata", detail: "Empezar con una cantidad pequeña", meal: "Comida", allergen: "Huevo" },
      { id: "w2d2", day: 9, title: "Repetir huevo", detail: "Aumentar gradualmente si lo tolera", meal: "Comida", allergen: "Huevo" },
      { id: "w2d3", day: 10, title: "Huevo, brócoli y AOVE", detail: "Textura mixta y sin sal", meal: "Comida", allergen: "Huevo" },
      { id: "w2d4", day: 11, title: "Ternera tierna con patata", detail: "Una opción rica en hierro", meal: "Comida" },
      { id: "w2d5", day: 12, title: "Ternera o lentejas", detail: "Repetición de alimento rico en hierro", meal: "Comida" },
      { id: "w2d6", day: 13, title: "Garbanzo y calabacín", detail: "Sin piel y bien triturado", meal: "Comida" },
      { id: "w2d7", day: 14, title: "Menú conocido", detail: "Comida y cena con alimentos tolerados", meal: "Comida + cena" },
    ],
  },
  {
    number: 3,
    title: "Nuevos alérgenos",
    subtitle: "Siempre de día y de uno en uno",
    days: [
      { id: "w3d1", day: 15, title: "Crema de cacahuete diluida", detail: "Una punta de cucharilla, nunca espesa", meal: "Comida", allergen: "Cacahuete" },
      { id: "w3d2", day: 16, title: "Repetir cacahuete", detail: "Con un alimento ya tolerado", meal: "Comida", allergen: "Cacahuete" },
      { id: "w3d3", day: 17, title: "Trigo", detail: "Pan muy blando o cereal sin azúcar", meal: "Comida", allergen: "Trigo" },
      { id: "w3d4", day: 18, title: "Repetir trigo", detail: "Con verdura o fruta conocida", meal: "Comida", allergen: "Trigo" },
      { id: "w3d5", day: 19, title: "Merluza con boniato", detail: "Bien cocinada y sin espinas", meal: "Comida", allergen: "Pescado" },
      { id: "w3d6", day: 20, title: "Repetir pescado", detail: "Desmenuzado o machacado", meal: "Comida", allergen: "Pescado" },
      { id: "w3d7", day: 21, title: "Alimentos conocidos", detail: "Un día sencillo de repetición", meal: "Comida + cena" },
    ],
  },
  {
    number: 4,
    title: "Consolidar",
    subtitle: "Combinar grupos y ganar variedad",
    days: [
      { id: "w4d1", day: 22, title: "Yogur natural y pera", detail: "Entero, pasteurizado y sin azúcar", meal: "Comida", allergen: "Lácteos" },
      { id: "w4d2", day: 23, title: "Lenteja, calabacín y AOVE", detail: "Hierro + verdura + energía", meal: "Comida" },
      { id: "w4d3", day: 24, title: "Huevo, patata y brócoli", detail: "Repetir un alérgeno tolerado", meal: "Comida", allergen: "Huevo" },
      { id: "w4d4", day: 25, title: "Salmón con boniato", detail: "Bien cocinado y sin espinas", meal: "Comida", allergen: "Pescado" },
      { id: "w4d5", day: 26, title: "Pollo, arroz y calabaza", detail: "Machacado + trozos blandos", meal: "Comida" },
      { id: "w4d6", day: 27, title: "Yogur, pera y cacahuete", detail: "Solo si todos están ya tolerados", meal: "Comida", allergen: "Cacahuete" },
      { id: "w4d7", day: 28, title: "Comida familiar adaptada", detail: "Sin sal, azúcar ni piezas de riesgo", meal: "Comida + cena" },
    ],
  },
];

const allergenNames = ["Huevo", "Cacahuete", "Trigo", "Pescado", "Lácteos"];

function formatDate(value: string) {
  if (!value) return "";
  return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short" }).format(
    new Date(`${value}T12:00:00`),
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("plan");
  const [week, setWeek] = useState(1);
  const [completed, setCompleted] = useState<string[]>([]);
  const [records, setRecords] = useState<FoodRecord[]>([]);
  const [ready, setReady] = useState(false);
  const [food, setFood] = useState("");
  const [date, setDate] = useState("");
  const [meal, setMeal] = useState<Meal>("Comida");
  const [texture, setTexture] = useState<Texture>("Mixto");
  const [reaction, setReaction] = useState("Sin reacción");
  const [note, setNote] = useState("");
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    try {
      setCompleted(JSON.parse(localStorage.getItem("vera-completed") || "[]"));
      setRecords(JSON.parse(localStorage.getItem("vera-records") || "[]"));
    } catch {
      setCompleted([]);
      setRecords([]);
    }
    setDate(new Date().toLocaleDateString("en-CA"));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("vera-completed", JSON.stringify(completed));
  }, [completed, ready]);

  useEffect(() => {
    if (ready) localStorage.setItem("vera-records", JSON.stringify(records));
  }, [records, ready]);

  const currentWeek = weekPlans[week - 1];
  const today = currentWeek.days.find((day) => !completed.includes(day.id)) || currentWeek.days[6];
  const totalProgress = Math.round((completed.length / 28) * 100);

  const allergensTried = useMemo(() => {
    return new Set(
      weekPlans
        .flatMap((item) => item.days)
        .filter((day) => day.allergen && completed.includes(day.id))
        .map((day) => day.allergen),
    );
  }, [completed]);

  function toggleComplete(id: string) {
    setCompleted((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function startRecord(day: PlanDay) {
    setFood(day.title);
    setMeal(day.meal.includes("Cena") ? "Cena" : "Comida");
    setActiveTab("registro");
    setSavedMessage("");
  }

  function submitRecord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!food.trim() || !date) return;
    const next: FoodRecord = {
      id: crypto.randomUUID(),
      date,
      food: food.trim(),
      meal,
      texture,
      reaction,
      note: note.trim(),
    };
    setRecords((current) => [next, ...current]);
    setFood("");
    setNote("");
    setReaction("Sin reacción");
    setSavedMessage("Experiencia guardada en este dispositivo.");
  }

  function removeRecord(id: string) {
    setRecords((current) => current.filter((record) => record.id !== id));
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => setActiveTab("plan")} aria-label="Ir al plan">
          <span className="brand-mark" aria-hidden="true">V</span>
          <span>
            <strong>El camino de Vera</strong>
            <small>Primeros sabores, a su ritmo</small>
          </span>
        </button>
        <div className="progress-cluster" aria-label={`${totalProgress}% del plan completado`}>
          <span>{completed.length} de 28 experiencias</span>
          <div className="progress-track"><i style={{ width: `${totalProgress}%` }} /></div>
        </div>
      </header>

      {activeTab === "plan" && (
        <>
          <section className="hero-grid">
            <article className="intro-card">
              <div>
                <p className="eyebrow">Roadbook de 4 semanas</p>
                <h1>Pequeños bocados,<br />grandes descubrimientos.</h1>
                <p className="intro-copy">
                  Un plan flexible para explorar alimentos sin prisas. La fórmula continúa siendo
                  el alimento principal de Vera.
                </p>
              </div>
              <div className="week-picker" aria-label="Elegir semana">
                {weekPlans.map((item) => (
                  <button
                    key={item.number}
                    className={week === item.number ? "week-button active" : "week-button"}
                    onClick={() => setWeek(item.number)}
                    aria-pressed={week === item.number}
                  >
                    <span>0{item.number}</span>
                    <small>{item.title}</small>
                  </button>
                ))}
              </div>
            </article>

            <article className="today-card">
              <div className="today-topline">
                <span className="paper-label">Hoy · Día {today.day}</span>
                <span className="meal-pill">{today.meal}</span>
              </div>
              <div className="food-orbit" aria-hidden="true">
                <span className="orbit-leaf" />
                <span className="orbit-dot one" />
                <span className="orbit-dot two" />
                <span className="orbit-dot three" />
              </div>
              <div className="today-content">
                {today.allergen && <p className="allergen-flag">Nuevo alérgeno · {today.allergen}</p>}
                <h2>{today.title}</h2>
                <p>{today.detail}</p>
              </div>
              <div className="today-actions">
                <button
                  className={completed.includes(today.id) ? "primary-button completed" : "primary-button"}
                  onClick={() => toggleComplete(today.id)}
                >
                  {completed.includes(today.id) ? "✓ Probado" : "Marcar como probado"}
                </button>
                <button className="text-button" onClick={() => startRecord(today)}>
                  Añadir una nota
                </button>
              </div>
            </article>
          </section>

          <section className="content-grid">
            <div className="week-section">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">Semana {currentWeek.number}</p>
                  <h2>{currentWeek.title}</h2>
                </div>
                <p>{currentWeek.subtitle}</p>
              </div>
              <div className="day-list">
                {currentWeek.days.map((day) => {
                  const isDone = completed.includes(day.id);
                  const isToday = day.id === today.id;
                  return (
                    <article className={`day-row ${isToday ? "is-today" : ""}`} key={day.id}>
                      <button
                        className={`check-button ${isDone ? "checked" : ""}`}
                        onClick={() => toggleComplete(day.id)}
                        aria-label={isDone ? `Desmarcar día ${day.day}` : `Marcar día ${day.day} como probado`}
                        aria-pressed={isDone}
                      >
                        {isDone ? "✓" : day.day}
                      </button>
                      <button className="day-copy" onClick={() => startRecord(day)}>
                        <strong>{day.title}</strong>
                        <span>{day.detail}</span>
                      </button>
                      <div className="day-meta">
                        {day.allergen && <span className="mini-tag">{day.allergen}</span>}
                        <span>{day.meal}</span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <aside className="side-column">
              <section className="allergen-card">
                <div className="section-heading compact">
                  <div>
                    <p className="eyebrow">Seguimiento</p>
                    <h2>Alérgenos</h2>
                  </div>
                  <span className="count-badge">{allergensTried.size}/5</span>
                </div>
                <div className="allergen-list">
                  {allergenNames.map((name) => (
                    <div key={name} className={allergensTried.has(name) ? "allergen-row tried" : "allergen-row"}>
                      <span className="allergen-icon" aria-hidden="true">
                        {allergensTried.has(name) ? "✓" : "·"}
                      </span>
                      <span>{name}</span>
                      <small>{allergensTried.has(name) ? "Probado" : "Pendiente"}</small>
                    </div>
                  ))}
                </div>
                <p className="card-note">Introducirlos de día, uno por uno y cuando Vera esté sana.</p>
              </section>

              <section className="gentle-note">
                <span aria-hidden="true">♡</span>
                <p><strong>Sin cantidades obligatorias.</strong> Vera decide cuánto comer. Tocar, oler y probar también cuentan.</p>
              </section>
            </aside>
          </section>
        </>
      )}

      {activeTab === "registro" && (
        <section className="single-page">
          <div className="page-intro">
            <p className="eyebrow">Diario de sabores</p>
            <h1>¿Cómo ha ido hoy?</h1>
            <p>Guardado únicamente en este dispositivo.</p>
          </div>
          <div className="record-grid">
            <form className="record-form" onSubmit={submitRecord}>
              <label>
                Alimento o receta
                <input value={food} onChange={(event) => setFood(event.target.value)} placeholder="Ej. Huevo con patata" required />
              </label>
              <div className="form-pair">
                <label>
                  Fecha
                  <input type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
                </label>
                <label>
                  Momento
                  <select value={meal} onChange={(event) => setMeal(event.target.value as Meal)}>
                    <option>Comida</option>
                    <option>Cena</option>
                  </select>
                </label>
              </div>
              <div className="form-pair">
                <label>
                  Textura
                  <select value={texture} onChange={(event) => setTexture(event.target.value as Texture)}>
                    <option>Mixto</option>
                    <option>Machacado</option>
                    <option>Cuchara</option>
                    <option>Trozos blandos</option>
                  </select>
                </label>
                <label>
                  Observación
                  <select value={reaction} onChange={(event) => setReaction(event.target.value)}>
                    <option>Sin reacción</option>
                    <option>Arcadas</option>
                    <option>Sarpullido o ronchas</option>
                    <option>Vómitos</option>
                    <option>Otro</option>
                  </select>
                </label>
              </div>
              <label>
                Nota opcional
                <textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="Qué le gustó, cuánto exploró, textura…" rows={4} />
              </label>
              <button className="primary-button" type="submit">Guardar experiencia</button>
              {savedMessage && <p className="success-message" role="status">{savedMessage}</p>}
            </form>

            <div className="history">
              <div className="section-heading compact">
                <div>
                  <p className="eyebrow">Historial</p>
                  <h2>Últimas experiencias</h2>
                </div>
                <span className="count-badge">{records.length}</span>
              </div>
              {records.length === 0 ? (
                <div className="empty-state">
                  <span aria-hidden="true">✦</span>
                  <p>Aún no hay registros. El primero aparecerá aquí.</p>
                </div>
              ) : (
                <div className="record-list">
                  {records.map((record) => (
                    <article className="record-item" key={record.id}>
                      <div>
                        <small>{formatDate(record.date)} · {record.meal}</small>
                        <h3>{record.food}</h3>
                        <p>{record.texture} · {record.reaction}</p>
                        {record.note && <blockquote>{record.note}</blockquote>}
                      </div>
                      <button onClick={() => removeRecord(record.id)} aria-label={`Eliminar registro de ${record.food}`}>×</button>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {activeTab === "guia" && (
        <section className="single-page guide-page">
          <div className="page-intro">
            <p className="eyebrow">Guía rápida</p>
            <h1>Comer con calma y seguridad.</h1>
            <p>Recordatorios prácticos para tener a mano durante estas primeras semanas.</p>
          </div>
          <div className="guide-grid">
            <article className="guide-card featured">
              <span className="guide-number">01</span>
              <h2>La fórmula sigue primero</h2>
              <p>No intentéis sustituir biberones ni alcanzar cantidades concretas. Los sólidos complementan y enseñan.</p>
            </article>
            <article className="guide-card">
              <span className="guide-number">02</span>
              <h2>Texturas seguras</h2>
              <p>Todo trozo debe poder aplastarse entre dos dedos. Vera come sentada erguida y acompañada.</p>
            </article>
            <article className="guide-card">
              <span className="guide-number">03</span>
              <h2>Alérgenos de día</h2>
              <p>Uno por uno, en poca cantidad y cuando esté sana. Si lo tolera, mantenedlo regularmente.</p>
            </article>
            <article className="guide-card">
              <span className="guide-number">04</span>
              <h2>Evitar por ahora</h2>
              <p>Miel, sal, azúcar, frutos secos enteros, piezas duras o redondas y pescados con alto mercurio.</p>
            </article>
          </div>
          <section className="alert-card">
            <div>
              <span aria-hidden="true">!</span>
            </div>
            <p><strong>Reacción importante:</strong> dificultad para respirar, decaimiento intenso o hinchazón de boca o garganta requieren llamar al 112. Esta guía no sustituye la valoración pediátrica.</p>
          </section>
        </section>
      )}

      <nav className="bottom-nav" aria-label="Navegación principal">
        <button className={activeTab === "plan" ? "active" : ""} onClick={() => setActiveTab("plan")}>
          <span aria-hidden="true">⌂</span>Plan
        </button>
        <button className={activeTab === "registro" ? "active" : ""} onClick={() => setActiveTab("registro")}>
          <span aria-hidden="true">✎</span>Registro
        </button>
        <button className={activeTab === "guia" ? "active" : ""} onClick={() => setActiveTab("guia")}>
          <span aria-hidden="true">◌</span>Guía
        </button>
      </nav>
    </main>
  );
}
