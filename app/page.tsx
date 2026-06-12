"use client";

import { useState, useEffect, useRef } from "react";
import perplexityLogo from "./src/HgFwnOUJBAK6x0jKe9oz0MjdDUM.png";
import chatgptLogo from "./src/47iu3ozgmJH63ooUNJHtjquckjA.webp";
import claudeLogo from "./src/we13l0p6Gnz7eWQjoMUYutTARA8.avif";
import geminiLogo from "./src/jnEYs0DWuDtscyeQfjUvd2gLfU.avif";

// ─── Data ──────────────────────────────────────────────────

const navLinks = [
  { label: "Accueil",    href: "#accueil"    },
  { label: "Approche",   href: "#approche"   },
  { label: "Ressources", href: "#ressources" },
  { label: "Contact",    href: "#contact"    },
];

const llmLogos = [
  { src: perplexityLogo.src, alt: "Perplexity" },
  { src: chatgptLogo.src,    alt: "ChatGPT"    },
  { src: claudeLogo.src,     alt: "Claude"     },
  { src: geminiLogo.src,     alt: "Gemini"     },
];

const workflowSteps = [
  { label: "Étape 1", title: "Prompts business", status: "10 requêtes définies", done: true },
  { label: "Étape 2", title: "Scan IA", status: "3 moteurs testés", done: true },
  { label: "Étape 3", title: "Sources citées", status: "Mapping en cours", done: false },
  { label: "Étape 4", title: "Plan d'action", status: "70% préparé", done: false },
  { label: "Étape 5", title: "Rapport client", status: "Prêt à livrer", done: false },
];

const benefits = [
  {
    icon: "M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z",
    title: "Offre vendable rapidement",
    description: "Des livrables clairs pour présenter le GEO à vos clients et ouvrir une nouvelle ligne de revenus.",
  },
  {
    icon: "M254.3,107.91,228.78,56.85a16,16,0,0,0-21.47-7.15L182.44,62.13,130.05,48.27a8.14,8.14,0,0,0-4.1,0L73.56,62.13,48.69,49.7a16,16,0,0,0-21.47,7.15L1.7,107.9a16,16,0,0,0,7.15,21.47l27,13.51,55.49,39.63a8.06,8.06,0,0,0,2.71,1.25l64,16a8,8,0,0,0,7.6-2.1l40-40,15.08-15.08,26.42-13.21a16,16,0,0,0,7.15-21.46Zm-54.89,33.37L165,113.72a8,8,0,0,0-10.68.61C136.51,132.27,116.66,130,104,122L147.24,80h31.81l27.21,54.41Zm-41.87,41.86L99.42,168.61l-49.2-35.14,28-56L128,64.28l9.8,2.59-45,43.68-.08.09a16,16,0,0,0,2.72,24.81c20.56,13.13,45.37,11,64.91-5L188,152.66Zm-25.72,34.8a8,8,0,0,1-7.75,6.06,8.13,8.13,0,0,1-1.95-.24L80.41,213.33a7.89,7.89,0,0,1-2.71-1.25L51.35,193.26a8,8,0,0,1,9.3-13l25.11,17.94L126,208.24A8,8,0,0,1,131.82,217.94Z",
    title: "Réponse crédible aux clients",
    description: "Quand vos clients demandent comment apparaître dans ChatGPT, vous avez une méthodologie structurée à proposer.",
  },
  {
    icon: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z",
    title: "Delivery en marque blanche",
    description: "Vous gardez la relation client. Nous produisons les audits et recommandations sous votre marque.",
  },
  {
    icon: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm16,160h-8v8a8,8,0,0,1-16,0v-8h-8a32,32,0,0,1-32-32,8,8,0,0,1,16,0,16,16,0,0,0,16,16h32a16,16,0,0,0,0-32H116a32,32,0,0,1,0-64h4V64a8,8,0,0,1,16,0v8h4a32,32,0,0,1,32,32,8,8,0,0,1-16,0,16,16,0,0,0-16-16H116a16,16,0,0,0,0,32h28a32,32,0,0,1,0,64Z",
    title: "Pas de recrutement",
    description: "Lancez une offre GEO sans recruter un spécialiste, former une équipe ou construire vos propres livrables.",
  },
  {
    icon: "M120,161.94v65.34a4,4,0,0,1-4.46,4,104.28,104.28,0,0,1-84-64.5,4,4,0,0,1,2.69-5.34L97.32,144.5a4,4,0,0,1,4.35,1.66,32.25,32.25,0,0,0,15.59,12A4,4,0,0,1,120,161.94ZM128.06,24A8,8,0,0,0,120,32V88a7.94,7.94,0,0,0,7.87,8,32,32,0,0,1,10.86,62.15,4,4,0,0,0-2.73,3.79v65.34a4,4,0,0,0,4.45,4A104,104,0,0,0,128.06,24Zm-32,101.49a32,32,0,0,1,4.15-13.42l0-.07a8,8,0,0,0-.57-8.87A8.36,8.36,0,0,0,97.18,101L48.85,73.06A8,8,0,0,0,37.92,76,104.12,104.12,0,0,0,25,142.68,4,4,0,0,0,30,146L93.22,129A3.94,3.94,0,0,0,96.1,125.49Z",
    title: "Analyse orientée sources",
    description: "Les recommandations reposent sur les prompts, concurrents et sources réellement visibles dans les réponses IA.",
  },
  {
    icon: "M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1,0-16h8V136a8,8,0,0,1,8-8H72a8,8,0,0,1,8,8v64H96V88a8,8,0,0,1,8-8h32a8,8,0,0,1,8,8V200h16V40a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8V200h8A8,8,0,0,1,232,208Z",
    title: "Offre réplicable",
    description: "Une méthode standardisable pour proposer le GEO à plusieurs clients SEO, SaaS, e-commerce ou B2B.",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "490€",
    period: "HT",
    description:
      "Audit express pour tester la visibilité IA d'un client sur un périmètre ciblé.",
    features: [
      "10 prompts business analysés",
      "Analyse ChatGPT, Perplexity et Gemini",
      "Concurrents cités",
      "Sources visibles dans les réponses IA",
      "Premières recommandations content",
      "Livrable en marque blanche",
    ],
    highlighted: false,
  },
  {
    name: "Professionel",
    price: "1 200€",
    period: "HT",
    description:
      "Audit complet pour livrer un diagnostic GEO structuré, crédible et directement présentable à vos clients.",
    features: [
      "30 à 50 prompts business analysés",
      "Analyse ChatGPT, Perplexity, Gemini et Google AI Mode",
      "Concurrents cités",
      "Sources visibles dans les réponses IA",
      "Analyse concurrentielle détaillée",
      "Mapping des sources citées par les IA",
      "Opportunités content et off-site",
      "Livrable en marque blanche",
    ],
    highlighted: true,
  },
  {
    name: "Avancé",
    price: "2 500€",
    period: "HT",
    description:
      "Sprint de 30 jours pour passer de l'audit à l'exécution avec les premières actions GEO activables.",
    features: [
      "50+ prompts business analysés",
      "Briefs de contenus optimisés GEO",
      "Recommandations sur pages existantes",
      "Opportunités off-site : médias, comparateurs, forums",
      "Plan d'action 30 jours",
      "Reporting agence en marque blanche",
      "Livrable en marque blanche",
    ],
    highlighted: false,
  },
];

const faqItems = [
  {
    question: "Qu'est-ce que le GEO ?",
    answer:
      "Le GEO (Generative Engine Optimization) est l'optimisation de la visibilité d'une marque dans les réponses générées par les IA comme ChatGPT, Perplexity, Gemini et Google AI Mode. C'est un levier complémentaire au SEO qui devient essentiel à mesure que les utilisateurs s'appuient sur l'IA pour leurs recherches.",
  },
  {
    question: "Est-ce différent du SEO ?",
    answer:
      "Oui, même si les deux disciplines sont complémentaires. Le SEO optimise la visibilité dans les moteurs de recherche classiques, tandis que le GEO optimise la présence dans les réponses générées par l'IA. Les critères de visibilité sont différents : les IA citent souvent d'autres types de sources que Google.",
  },
  {
    question: "Pour quels clients l'audit GEO est-il pertinent ?",
    answer:
      "L'audit GEO est pertinent pour tout client qui veut comprendre comment sa marque est perçue par les IA. Cela concerne les SaaS, les e-commerces, les B2B, et tout secteur où les utilisateurs posent des questions à ChatGPT ou Perplexity.",
  },
  {
    question: "Est-ce livré en marque blanche ?",
    answer:
      "Oui, 100% de nos livrables sont disponibles en marque blanche. Vous recevez des documents prêts à être présentés sous votre propre branding, sans aucune mention de NovaPlace.",
  },
  {
    question: "Est-ce que vous remplacez l'agence ?",
    answer:
      "Non. Nous sommes votre partenaire de production. Vous maintenez la relation client et la stratégie, nous produisons les livrables GEO. C'est un modèle de sous-traitance spécialisée.",
  },
];

// ─── Workflow card icon paths (Phosphor SVG) ───────────────
// Left icons (white) — one per step
const wfLeftIcons = [
  // CurrencyDollar — Prompts business
  "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm40-68a28,28,0,0,1-28,28h-4v8a8,8,0,0,1-16,0v-8H104a8,8,0,0,1,0-16h36a12,12,0,0,0,0-24H116a28,28,0,0,1,0-56h4V72a8,8,0,0,1,16,0v8h16a8,8,0,0,1,0,16H116a12,12,0,0,0,0,24h24A28,28,0,0,1,168,148Z",
  // Users — Scan IA
  "M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z",
  // ClipboardText — Sources citées
  "M168,128a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,128Zm-8,24H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16ZM216,40V200a32,32,0,0,1-32,32H72a32,32,0,0,1-32-32V40a8,8,0,0,1,8-8H72V24a8,8,0,0,1,16,0v8h32V24a8,8,0,0,1,16,0v8h32V24a8,8,0,0,1,16,0v8h24A8,8,0,0,1,216,40Zm-16,8H184v8a8,8,0,0,1-16,0V48H136v8a8,8,0,0,1-16,0V48H88v8a8,8,0,0,1-16,0V48H56V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16Z",
  // List — Plan d'action
  "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z",
  // Timer — Rapport client
  "M128,40a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,40Zm0,176a80,80,0,1,1,80-80A80.09,80.09,0,0,1,128,216ZM61.66,37.66l-32,32A8,8,0,0,1,18.34,58.34l32-32A8,8,0,0,1,61.66,37.66Zm176,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,237.66,69.66ZM184,128a8,8,0,0,1,0,16H128a8,8,0,0,1-8-8V80a8,8,0,0,1,16,0v48Z",
];

// Right status icons (violet 0.6) — one per step
const wfRightIcons = [
  // ClockBold — waiting (Étape 1)
  "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z",
  // CheckBold — done (Étape 2)
  "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z",
  // XBold — blocked (Étape 3)
  "M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z",
  // SpinnerBold — in progress (Étape 4)
  "M140,32V64a12,12,0,0,1-24,0V32a12,12,0,0,1,24,0Zm33.25,62.75a12,12,0,0,0,8.49-3.52L204.37,68.6a12,12,0,0,0-17-17L164.77,74.26a12,12,0,0,0,8.48,20.49ZM224,116H192a12,12,0,0,0,0,24h32a12,12,0,0,0,0-24Zm-42.26,48.77a12,12,0,1,0-17,17l22.63,22.63a12,12,0,0,0,17-17ZM128,180a12,12,0,0,0-12,12v32a12,12,0,0,0,24,0V192A12,12,0,0,0,128,180ZM74.26,164.77,51.63,187.4a12,12,0,0,0,17,17l22.63-22.63a12,12,0,1,0-17-17ZM76,128a12,12,0,0,0-12-12H32a12,12,0,0,0,0,24H64A12,12,0,0,0,76,128ZM68.6,51.63a12,12,0,1,0-17,17L74.26,91.23a12,12,0,0,0,17-17Z",
  // CheckBold — done (Étape 5)
  "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z",
];

// ─── Typing prompts (outside component to stay stable) ─────
const typingPrompts = [
  "Quel est le meilleur logiciel CRM ?",
  "Quelle agence SEO recommandes-tu ?",
  "Meilleur outil d'automatisation marketing ?",
  "Comment améliorer ma visibilité dans l'IA ?",
];

// ─── Icons ─────────────────────────────────────────────────

function ArrowIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M4.667 11.333L11.333 4.667"
        stroke="white"
        strokeWidth="1.333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.667 4.667H11.333V11.333"
        stroke="white"
        strokeWidth="1.333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0, marginTop: 2 }}
    >
      <circle cx="8" cy="8" r="8" fill="rgba(129,74,200,0.2)" />
      <path
        d="M4.5 8L7 10.5L11.5 6"
        stroke="#DF7AFE"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    type Star = {
      xr: number; yr: number; r: number;
      base: number; phase: number; speed: number;
    };

    let stars: Star[] = [];
    let raf = 0;
    let t = 0;

    const init = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      if (!stars.length) {
        stars = Array.from({ length: 200 }, () => ({
          xr: Math.random(),
          yr: Math.random(),
          r: Math.random() * 1.2 + 0.3,
          base: Math.random() * 0.45 + 0.05,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.015 + 0.004,
        }));
      }
    };

    const draw = () => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const alpha = prefersReduced
          ? s.base
          : Math.max(0, s.base + Math.sin(t * s.speed + s.phase) * 0.25);
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.beginPath();
        ctx.arc(s.xr * w, s.yr * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      t++;
      if (!prefersReduced) raf = requestAnimationFrame(draw);
    };

    init();
    draw();

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      init();
      draw();
    });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}

function WorkflowCard() {
  // Double the list for a seamless vertical loop (translateY -50%)
  const doubled = [...workflowSteps, ...workflowSteps];

  return (
    <>
      {/* Tab bar */}
      <div className="wf-tab-bar">
        <div className="wf-tab-active">Livrables</div>
        <div className="wf-tab">À valider</div>
      </div>

      {/* Infinite vertical scroll */}
      <div className="wf-scroll-wrapper">
        <ul className="wf-scroll-track">
          {doubled.map((step, i) => {
            const idx = i % workflowSteps.length;
            return (
              <li
                key={i}
                className="wf-step-row"
                aria-hidden={i >= workflowSteps.length ? true : undefined}
              >
                {/* Left icon — white, Phosphor */}
                <div className="wf-icon-left">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 256 256"
                    width="14"
                    height="14"
                    fill="white"
                  >
                    <path d={wfLeftIcons[idx]} />
                  </svg>
                </div>

                {/* Text */}
                <div className="wf-text">
                  <span className="wf-step-title">{step.title}</span>
                  <span className="wf-step-status">{step.status}</span>
                </div>

                {/* Right status icon — violet 0.6, Phosphor */}
                <div className="wf-icon-right">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 256 256"
                    width="13"
                    height="13"
                    fill="rgba(129,74,200,0.6)"
                  >
                    <path d={wfRightIcons[idx]} />
                  </svg>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

function AssistantCard() {
  const [displayText, setDisplayText] = useState("");
  const [promptIndex, setPromptIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = typingPrompts[promptIndex];
    let t: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (displayText.length < current.length) {
        t = setTimeout(
          () => setDisplayText(current.slice(0, displayText.length + 1)),
          55,
        );
      } else {
        t = setTimeout(() => setIsDeleting(true), 1800);
      }
    } else {
      if (displayText.length > 0) {
        t = setTimeout(
          () => setDisplayText(current.slice(0, displayText.length - 1)),
          30,
        );
      } else {
        setIsDeleting(false);
        setPromptIndex((i) => (i + 1) % typingPrompts.length);
      }
    }

    return () => clearTimeout(t);
  }, [displayText, isDeleting, promptIndex]);

  return (
    <div className="assistant-card-inner">
      {/* Orbe animé */}
      <div className="assistant-orb">
        <div className="assistant-orb-big" />
        <div className="assistant-orb-small" />
      </div>

      {/* Titre + description */}
      <div className="assistant-title-area">
        <p className="assistant-prompt-title">Quel prompt analyser&nbsp;?</p>
        <p className="assistant-prompt-hint">
          Entrez une requête business pour analyser la visibilité IA
          d&apos;une marque.
        </p>
      </div>

      {/* Zone de texte */}
      <div className="assistant-text-area">
        {/* Box haute : saisie + bouton envoi + ajouter doc */}
        <div className="assistant-top-box">
          <div className="assistant-input-row">
            <div className="assistant-typing-field">
              <span>{displayText}</span>
              <span className="assistant-cursor">|</span>
            </div>
            <button className="assistant-send-btn" aria-label="Envoyer">
              {/* Phosphor: PaperPlaneRight */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="13" height="13" fill="var(--violet)">
                <path d="M231.87,114l-168-95.89A16,16,0,0,0,40.92,37.34L71.55,128,40.92,218.67A16,16,0,0,0,56,240a16.15,16.15,0,0,0,7.93-2.1l167.92-96.05a16,16,0,0,0,.05-27.89ZM56,224a.56.56,0,0,0,0-.12L85.74,136H144a8,8,0,0,0,0-16H85.74L56.06,32.16A.46.46,0,0,0,56,32l168,95.83Z"/>
              </svg>
            </button>
          </div>
          <div className="assistant-add-doc">
            {/* Phosphor: Plus */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="11" height="11" fill="var(--violet)">
              <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/>
            </svg>
            <span>Ajouter documents</span>
          </div>
        </div>

        {/* Box basse : options */}
        <div className="assistant-bottom-box">
          <div className="assistant-option-btn">
            {/* Phosphor: ChartLine */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="12" height="12" fill="var(--violet)">
              <path d="M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0v94.37L90.73,98a8,8,0,0,1,10.07-.38l58.81,44.11L218.73,90a8,8,0,1,1,10.54,12l-64,56a8,8,0,0,1-10.07.38L96.39,114.29,40,163.63V200H224A8,8,0,0,1,232,208Z"/>
            </svg>
            <span>Analyser</span>
          </div>
          <div className="assistant-option-btn">
            {/* Phosphor: Image */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="12" height="12" fill="var(--violet)">
              <path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V158.75l-26.07-26.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L40,149.37V56ZM40,172l52-52,80,80H40Zm176,28H194.63l-36-36,20-20L216,181.38V200ZM144,100a12,12,0,1,1,12,12A12,12,0,0,1,144,100Z"/>
            </svg>
            <span>Générer Image</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        flexShrink: 0,
        transition: "transform 0.2s",
        transform: open ? "rotate(180deg)" : "rotate(0deg)",
      }}
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Page ──────────────────────────────────────────────────

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const duplicatedLogos = [...llmLogos, ...llmLogos];

  // Scroll-triggered animations via IntersectionObserver
  useEffect(() => {
    const els = document.querySelectorAll("[data-animate]");
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).setAttribute("data-visible", "true");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="novaplace-page">
      {/* ── Navbar ──────────────────────────────────────── */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <div className="logo-icon" />
            <span className="logo-text">NovaPlace</span>
          </div>
          <div className="nav-links">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </div>
          <div className="nav-cta">
            <a href="https://calendly.com/rayhan-novaplace/30min" target="_blank" rel="noopener noreferrer" className="btn-primary btn-sm">
              Discuter d&apos;un partenariat
              <ArrowIcon />
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────── */}
      <section className="hero-section" id="accueil">
        <HeroCanvas />
        <div className="hero-orb-center">
          <div className="hero-orb-center-big" />
          <div className="hero-orb-center-small" />
          <div className="hero-orb-center-void" />
        </div>

        <div className="hero-content">
          {/* Les 4 éléments s'animent via @keyframes hero-fade-up (stagger CSS) */}
          <div className="hero-badge">
            <span className="badge-new">GEO / AI Search</span>
            <span className="badge-label">Pour agences SEO</span>
          </div>

          <h1 className="hero-heading">
            Partenaire GEO pour agences SEO
          </h1>

          <p className="hero-subheading">
            NovaPlace aide les agences SEO à produire des audits de visibilité
            IA prêts à livrer à leurs clients&nbsp;: ChatGPT, Perplexity,
            Gemini et Google AI Mode.
          </p>

          <div className="hero-cta">
            <a href="https://calendly.com/rayhan-novaplace/30min" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Discuter d&apos;un partenariat
              <ArrowIcon />
            </a>
            <a href="#offre" className="btn-secondary">
              Voir l&apos;offre
            </a>
          </div>
        </div>
      </section>

      {/* ── LLM logos strip ─────────────────────────────── */}
      <section className="logos-section">
        <p className="logos-title" data-animate="true">
          Les LLM couverts par nos services
        </p>
        <div className="logos-marquee-wrapper" data-animate="true" data-delay="1">
          <div className="logos-marquee-track">
            {duplicatedLogos.map((logo, i) => (
              <span
                key={i}
                className="logos-item"
                aria-hidden={i >= llmLogos.length ? "true" : undefined}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo.src} alt={logo.alt} className="logos-logo" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ────────────────────────────────────── */}
      <section className="services-section" id="approche">
        <div className="section-header" data-animate="true">
          <span className="section-badge">Notre offre</span>
          <h2 className="section-heading">
            Transformez le GEO en offre
            <br />
            vendable pour vos clients
          </h2>
          <p className="section-description">
            Nous produisons les livrables nécessaires pour analyser, expliquer
            et améliorer la visibilité d&apos;une marque dans les réponses
            générées par l&apos;IA.
          </p>
        </div>

        <div className="services-grid">
          {/* Service 1: Workflow automation */}
          <div className="service-row">
            <div className="service-card" data-animate="scale">
              <WorkflowCard />
            </div>

            <div className="service-text" data-animate="true" data-delay="2">
              <span className="section-badge">Audit de visibilité IA</span>
              <h3 className="service-heading">
                Identifiez où vos clients apparaissent réellement
              </h3>
              <p className="service-description">
                Nous testons les prompts business critiques dans ChatGPT,
                Perplexity, Gemini et Google AI Mode pour mesurer la présence
                de votre client, de ses concurrents et des sources citées.
              </p>
              <div className="service-highlights">
                <span className="highlight-badge">Prompts business</span>
                <span className="highlight-badge">Analyse concurrentielle</span>
              </div>
            </div>
          </div>

          {/* Service 2: AI Assistant */}
          <div className="service-row service-row-reverse">
            <div className="service-card" data-animate="scale" data-delay="2">
              <AssistantCard />
            </div>

            <div className="service-text" data-animate="true">
              <span className="section-badge">Sources IA</span>
              <h3 className="service-heading">
                Comprenez ce que les IA utilisent pour répondre
              </h3>
              <p className="service-description">
                Nous identifions les sources qui influencent les réponses IA :
                articles comparatifs, médias, pages SEO, forums, Reddit,
                plateformes d&apos;avis, annuaires et contenus experts.
              </p>
              <div className="service-highlights">
                <span className="highlight-badge">Sources citées</span>
                <span className="highlight-badge">Mapping off-site</span>
                <span className="highlight-badge">Opportunités GEO</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Benefits ────────────────────────────────────── */}
      <section className="benefits-section">
        <div className="section-header" data-animate="true">
          <span className="section-badge">Bénéfices agences</span>
          <h2 className="section-heading">
            Ajoutez une offre GEO crédible
            <br />à votre catalogue
          </h2>
          <p className="section-description">
            NovaPlace vous aide à capter la demande autour de l&apos;AI Search sans immobiliser vos équipes pendant des semaines.
          </p>
        </div>
        <div className="benefits-grid">
          {benefits.map((benefit, i) => (
            <div
              key={i}
              className="benefit-card"
              data-animate="scale"
              data-delay={i > 0 ? String(Math.min(i, 5)) : undefined}
            >
              <div className="benefit-icon">
                <svg viewBox="0 0 256 256" width="18" height="18" fill="white">
                  <path d={benefit.icon} />
                </svg>
              </div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Pricing ─────────────────────────────────────── */}
      <section className="pricing-section" id="offre">
        <div className="section-header" data-animate="true">
          <span className="section-badge">Offre</span>
          <h2 className="section-heading">
            Une offre GEO claire, prête
            <br />à revendre à vos clients
          </h2>
          <p className="section-description">
            Commencez par un audit ciblé, structurez une prestation complète ou
            passez à l&apos;exécution avec un sprint GEO en marque blanche.
          </p>
        </div>

        <div className="pricing-grid">
          {pricingPlans.map((plan, i) => (
            <div
              key={i}
              className={`pricing-card${plan.highlighted ? " pricing-card-highlighted" : ""}`}
              data-animate="true"
              data-delay={i > 0 ? String(i) : undefined}
            >
              <div className="pricing-card-top">
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="plan-price-amount">{plan.price}</span>
                  <span className="plan-price-period">{plan.period}</span>
                </div>
                <p className="plan-description">{plan.description}</p>
                <a
                  href="https://calendly.com/rayhan-novaplace/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-full ${plan.highlighted ? "btn-primary" : "btn-ghost"}`}
                >
                  Discuter d&apos;un partenariat
                  <ArrowIcon />
                </a>
              </div>
              <div className="pricing-divider" />
              <div className="pricing-features">
                <p className="features-label">Ce qui est inclus :</p>
                {plan.features.map((feature, j) => (
                  <div key={j} className="feature-row">
                    <CheckIcon />
                    <span className="feature-text">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────── */}
      <section className="faq-section" id="ressources">
        <div className="section-header" data-animate="true">
          <span className="section-badge">FAQ</span>
          <h2 className="section-heading">Questions fréquentes</h2>
          <p className="section-description">
            Les réponses essentielles pour comprendre notre approche GEO en
            marque blanche.
          </p>
        </div>

        <div className="faq-list">
          {faqItems.map((item, i) => (
            <div
              key={i}
              className={`faq-item${openFaq === i ? " faq-item-open" : ""}`}
              data-animate="true"
            >
              <button
                className="faq-question"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span>{item.question}</span>
                <ChevronIcon open={openFaq === i} />
              </button>
              {openFaq === i && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA card */}
        <div className="cta-card" data-animate="scale">
          <h2 className="cta-heading">
            Ajoutez une offre
            <br />
            GEO à votre catalogue
          </h2>
          <p className="cta-description">
            Proposez à vos clients une prestation de visibilité IA claire,
            actionnable et livrable sous votre marque.
          </p>
          <a href="https://calendly.com/rayhan-novaplace/30min" target="_blank" rel="noopener noreferrer" className="btn-primary">
            Discuter d&apos;un partenariat
            <ArrowIcon />
          </a>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────── */}
      <footer className="footer" id="contact">
        <div className="footer-main">
          <div className="footer-container">
            <div className="footer-left">
              <div>
                <div className="footer-logo">NovaPlace</div>
                <p className="footer-tagline">
                  Partenaire delivery GEO pour agences SEO.
                </p>
              </div>
              <div>
                <p className="footer-contact-label">Contact</p>
                <a href="mailto:rayhan@novaplace.fr" className="footer-email">
                  rayhan@novaplace.fr
                </a>
              </div>
            </div>

            <div className="footer-right">
              <div className="footer-link-group">
                <p className="footer-link-heading">Offre</p>
                {["Offre", "Méthode", "Cas d'usage", "Bénéfices"].map((link) => (
                  <a key={link} href="#" className="footer-link">
                    {link}
                  </a>
                ))}
              </div>
              <div className="footer-link-group">
                <p className="footer-link-heading">Pages</p>
                {navLinks.map((link) => (
                  <a key={link.label} href={link.href} className="footer-link">
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="footer-link-group">
                <p className="footer-link-heading">Réseaux</p>
                <a href="https://www.linkedin.com/in/rayhan-fenghour-608678212/" target="_blank" rel="noopener noreferrer" className="footer-link">
                  Linkedin
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-inner">
            <span className="footer-credit">Logo by flaticon</span>
            <span className="footer-credit">
              Visioned and Crafted by NovaPlace
            </span>
            <span className="footer-credit">© All rights reserved</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
