const cms_data = {
  stats: [
    { value: "120+", label: "beta teams onboarded" },
    { value: "31%", label: "fewer status meetings" },
    { value: "4.8/5", label: "average team satisfaction" },
    { value: "10 min", label: "typical setup time" },
  ],
  features: [
    {
      title: "Focus lane planner",
      description:
        "Auto-suggests deep-work windows by learning when your team has the highest completion momentum.",
    },
    {
      title: "Meeting drag monitor",
      description:
        "Flags overbooked calendars and recommends async alternatives before burnout compounds.",
    },
    {
      title: "Workload radar",
      description:
        "Visualizes who is overloaded and who has capacity, helping leads rebalance work in minutes.",
    },
    {
      title: "AI standup briefs",
      description:
        "Generates concise daily updates from task tools so your team can skip repetitive check-ins.",
    },
    {
      title: "Sprint health score",
      description:
        "Tracks execution rhythm, blocked work, and carryover risk with actionable recommendations.",
    },
    {
      title: "Ritual templates",
      description:
        "Use proven weekly planning and retro workflows without rebuilding the process every sprint.",
    },
  ],
  steps: [
    {
      title: "Connect your stack",
      description:
        "Sync calendar, project tools, and communication channels in one guided setup.",
    },
    {
      title: "Set team focus rules",
      description:
        "Define no-meeting hours, handoff windows, and deep-work goals for each pod.",
    },
    {
      title: "Run on PulseDesk",
      description:
        "Review daily insights, adjust workload early, and protect execution time each week.",
    },
  ],
  testimonials: [
    {
      quote:
        "PulseDesk gave us back our mornings. We cut weekly meeting time and still improved launch predictability.",
      name: "Avery Lin",
      role: "Head of Product",
      company: "Northgrid",
    },
    {
      quote:
        "The workload radar helped us spot silent overload in two teams before anyone burned out.",
      name: "Mina Patel",
      role: "Engineering Manager",
      company: "Cobalt Systems",
    },
    {
      quote:
        "Our async updates are finally useful. The AI standup brief is now mandatory in every squad.",
      name: "Jonah Cruz",
      role: "Operations Lead",
      company: "Verity Cloud",
    },
  ],
  plans: [
    {
      plan_name: "Starter",
      price: "$19",
      billing_note: "per user/month",
      feature_list: [
        "Up to 20 seats",
        "Focus lane planner",
        "Calendar + Slack integration",
      ],
      highlighted: false,
    },
    {
      plan_name: "Pro",
      price: "$39",
      billing_note: "per user/month",
      feature_list: [
        "Unlimited seats",
        "Workload radar + sprint health",
        "AI standup briefs",
        "Priority support",
      ],
      highlighted: true,
    },
    {
      plan_name: "Enterprise",
      price: "Custom",
      billing_note: "annual contract",
      feature_list: [
        "Dedicated success manager",
        "Custom policy controls",
        "Advanced analytics export",
      ],
      highlighted: false,
    },
  ],
  faq: [
    {
      question: "Do you support hybrid teams in different time zones?",
      answer:
        "Yes. PulseDesk is built for distributed operations and supports local-team scheduling policies by region.",
    },
    {
      question: "How long does onboarding take?",
      answer:
        "Most teams complete setup in under 10 minutes and see useful scheduling insights by day two.",
    },
    {
      question: "Can we pilot before a full rollout?",
      answer:
        "Absolutely. Start with one team, compare baseline metrics, and expand once the workflow is proven.",
    },
    {
      question: "Is our data used to train public AI models?",
      answer:
        "No. Customer workspace data is isolated and never used to train public models.",
    },
  ],
};

const byId = (id) => document.getElementById(id);

function renderStats() {
  const root = byId("stats-grid");
  root.innerHTML = cms_data.stats
    .map(
      (item) => `
      <article class="stat-card">
        <span class="stat-value">${item.value}</span>
        <span class="stat-label">${item.label}</span>
      </article>
    `,
    )
    .join("");
}

function renderFeatures() {
  const root = byId("feature-grid");
  root.innerHTML = cms_data.features
    .map(
      (item) => `
      <article class="feature-card">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </article>
    `,
    )
    .join("");
}

function renderSteps() {
  const root = byId("steps-grid");
  root.innerHTML = cms_data.steps
    .map(
      (item, index) => `
      <article class="step-card">
        <span class="step-index">${index + 1}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </article>
    `,
    )
    .join("");
}

function renderTestimonials() {
  const root = byId("testimonial-grid");
  root.innerHTML = cms_data.testimonials
    .map(
      (item) => `
      <article class="quote-card">
        <blockquote>\"${item.quote}\"</blockquote>
        <cite>${item.name}, ${item.role} at ${item.company}</cite>
      </article>
    `,
    )
    .join("");
}

function renderPricing() {
  const root = byId("pricing-grid");
  root.innerHTML = cms_data.plans
    .map(
      (plan) => `
      <article class="price-card" data-highlighted="${plan.highlighted}">
        <h3 class="plan-name">${plan.plan_name}</h3>
        <p class="plan-price">${plan.price}</p>
        <p class="plan-note">${plan.billing_note}</p>
        <ul class="plan-features">
          ${plan.feature_list.map((feature) => `<li>${feature}</li>`).join("")}
        </ul>
      </article>
    `,
    )
    .join("");
}

function renderFaq() {
  const root = byId("faq-list");
  root.innerHTML = cms_data.faq
    .map(
      (item, index) => `
      <article class="faq-item">
        <button class="faq-question" type="button" aria-expanded="${index === 0}" aria-controls="faq-answer-${index}" id="faq-button-${index}">
          ${item.question}
        </button>
        <div class="faq-answer" id="faq-answer-${index}" role="region" aria-labelledby="faq-button-${index}" ${index === 0 ? "" : "hidden"}>
          <p>${item.answer}</p>
        </div>
      </article>
    `,
    )
    .join("");

  root.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      const targetId = button.getAttribute("aria-controls");
      const answer = document.getElementById(targetId);

      button.setAttribute("aria-expanded", String(!expanded));
      answer.hidden = expanded;
    });
  });
}

function wireWaitlistForm() {
  const form = document.querySelector(".waitlist-form");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const input = document.getElementById("email");
    if (!input.checkValidity()) {
      input.reportValidity();
      return;
    }

    form.innerHTML =
      "<p role='status' aria-live='polite'>Thanks. You are on the waitlist.</p>";
  });
}

function init() {
  renderStats();
  renderFeatures();
  renderSteps();
  renderTestimonials();
  renderPricing();
  renderFaq();
  wireWaitlistForm();
}

init();
