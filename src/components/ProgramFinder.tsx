import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { useApp } from "../context/AppContext";
import { programs } from "../data/programs";
import { profile } from "../data/profile";

/** A goal changes the real program shown and prefills the inquiry, without submitting it. */
export default function ProgramFinder() {
  const { lang } = useApp();
  const es = lang === "es";
  const [goal, setGoal] = useState(0);
  const labels = es
    ? ["Conversación cotidiana", "Trabajo y negocios", "Viajes y nuevas experiencias"]
    : ["Everyday conversation", "Work and business", "Travel and new experiences"];
  const program = programs[goal === 1 ? 1 : 0];
  const message = es
    ? `Hola Christopher, me interesa ${program.name}. Mi objetivo es: ${labels[goal]}. ¿Podrías darme más información?`
    : `Hello Christopher, I am interested in ${program.name}. My goal is ${labels[goal].toLowerCase()}. Could you share more information?`;
  return (
    <div className="program-finder">
      <div className="finder-intro">
        <h3>{es ? "¿Para qué quieres tu inglés?" : "Where will English take you?"}</h3>
        <p>
          {es
            ? "Elige tu objetivo. Explora una ruta para empezar."
            : "Choose your goal. Explore a place to begin."}
        </p>
        <div className="goal-list" aria-label={es ? "Tu objetivo" : "Your goal"}>
          {labels.map((label, i) => (
            <button key={label} type="button" aria-pressed={goal === i} onClick={() => setGoal(i)}>
              <span>{label}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
      <div className="finder-result" aria-live="polite" aria-atomic="true">
        <p className="finder-caption">{es ? "Explora este programa" : "A program to explore"}</p>
        <h3>{program.name}</h3>
        <p>{program.tagline[lang]}</p>
        <ul>
          {program.format.map((item) => (
            <li key={item.en}>
              <Check size={17} aria-hidden="true" />
              {item[lang]}
            </li>
          ))}
        </ul>
        <p className="finder-levels">
          {es ? "Niveles" : "Levels"}: {es && goal === 1 ? "Principiante – B1+/B2" : program.levels}
        </p>
        <a
          className="btn btn-primary"
          href={`${profile.contact.whatsappUrl}?text=${encodeURIComponent(message)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {es ? "Consulta por este programa" : "Ask about this program"}
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
        <small>
          {es
            ? "Abre WhatsApp con tu consulta. Tú decides cuándo enviarla."
            : "Opens WhatsApp with your inquiry. You choose when to send it."}
        </small>
      </div>
    </div>
  );
}
