"use client";

import { useState, useEffect } from "react";

// ─── Data ──────────────────────────────────────────────────

const navLinks = ["Accueil", "Approche", "Ressources", "Contact"];

const llmLogos = [
  "ChatGPT",
  "Perplexity",
  "Gemini",
  "Google AI Mode",
  "Claude",
  "Mistral",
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
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="1" y="1" width="7" height="7" rx="1.5" stroke="white" strokeWidth="1.5" />
        <rect x="10" y="1" width="7" height="7" rx="1.5" stroke="white" strokeWidth="1.5" />
        <rect x="1" y="10" width="7" height="7" rx="1.5" stroke="white" strokeWidth="1.5" />
        <rect x="10" y="10" width="7" height="7" rx="1.5" stroke="white" strokeWidth="1.5" />
      </svg>
    ),
    title: "Offre réplicable",
    description:
      "Une méthode standardisable pour proposer le GEO à plusieurs clients SEO, SaaS, e-commerce ou B2B.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="9" r="7.5" stroke="white" strokeWidth="1.5" />
        <path d="M6 9l2.5 2.5L12 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Marque blanche",
    description:
      "Tous les livrables sont fournis sous votre marque, prêts à présenter directement à vos clients.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2L10.5 7H16L11.5 10L13 15L9 12L5 15L6.5 10L2 7H7.5L9 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
    title: "Recommandations actionnables",
    description:
      "Les recommandations reposent sur les prompts, concurrents et sources réellement visibles dans les réponses IA.",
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
              <a key={link} href="#" className="nav-link">
                {link}
              </a>
            ))}
          </div>
          <div className="nav-cta">
            <a href="#" className="btn-primary btn-sm">
              Discuter d&apos;un partenariat
              <ArrowIcon />
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────── */}
      <section className="hero-section">
        <div className="hero-bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/23927024614f889b8f62d6d2486d59c7a6143207?width=3840"
            alt=""
            className="hero-particles"
          />
        </div>
        <div className="hero-orb-left" />
        <div className="hero-orb-right-wrapper">
          <div className="hero-orb-big" />
          <div className="hero-orb-small" />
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
            <a href="#" className="btn-primary">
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
              <span key={i} className="logos-item">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ────────────────────────────────────── */}
      <section className="services-section">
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
              <div className="workflow-card-header">
                <div className="window-dot window-dot-red" />
                <div className="window-dot window-dot-yellow" />
                <div className="window-dot window-dot-green" />
                <span className="workflow-card-title">Audit GEO · En cours</span>
                <div className="workflow-card-tabs">
                  <span className="workflow-tab workflow-tab-active">Livrables</span>
                  <span className="workflow-tab">À valider</span>
                </div>
              </div>
              <div className="workflow-steps">
                {workflowSteps.map((step, i) => (
                  <div key={i} className="workflow-step">
                    <div className="step-icon-holder">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <circle
                          cx="6"
                          cy="6"
                          r="3"
                          fill={step.done ? "#DF7AFE" : "#814AC8"}
                          opacity={step.done ? 1 : 0.6}
                        />
                      </svg>
                    </div>
                    <div className="step-info">
                      <span className="step-number">{step.label}</span>
                      <span className="step-title">{step.title}</span>
                    </div>
                    <span className="step-status">{step.status}</span>
                  </div>
                ))}
              </div>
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
        <div className="benefits-grid">
          {benefits.map((benefit, i) => (
            <div
              key={i}
              className="benefit-card"
              data-animate="true"
              data-delay={i > 0 ? String(i) : undefined}
            >
              <div className="benefit-icon">{benefit.icon}</div>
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
                  href="#"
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
      <section className="faq-section">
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
          <a href="#" className="btn-primary">
            Discuter d&apos;un partenariat
            <ArrowIcon />
          </a>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────── */}
      <footer className="footer">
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
                {["Accueil", "Approche", "Ressources", "Contact"].map((link) => (
                  <a key={link} href="#" className="footer-link">
                    {link}
                  </a>
                ))}
              </div>
              <div className="footer-link-group">
                <p className="footer-link-heading">Réseaux</p>
                <a href="#" className="footer-link">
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
