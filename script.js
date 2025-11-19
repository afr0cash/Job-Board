const jobData = [
  {
    id: "pm-lead",
    title: "Senior Product Manager",
    company: "Lumina AI",
    location: "Remote · US timezones",
    type: "full-time",
    team: "Product",
    summary: "Own roadmap definition for Lumina's workflow automation suite.",
    tags: ["B2B SaaS", "AI", "Leadership"],
    details: {
      intro:
        "Lead a cross-functional squad of 7 while partnering with research & design to shape the automation platform roadmap.",
      responsibilities: [
        "Translate qualitative research into quarterly bets",
        "Manage prioritization of ML-assisted workflow initiatives",
        "Define success metrics and run growth experiments",
      ],
    },
    postedAt: "2024-05-10T08:00:00Z",
    featured: true,
  },
  {
    id: "ux-researcher",
    title: "UX Researcher",
    company: "Arcade",
    location: "New York, NY",
    type: "full-time",
    team: "Design",
    summary: "Shape product strategy for Arcade's marketplace through foundational research.",
    tags: ["Marketplace", "Hybrid", "Research"],
    details: {
      intro:
        "You'll collaborate with design and product to uncover insights for the seller onboarding and trust tracks.",
      responsibilities: [
        "Plan and moderate mixed-method studies",
        "Synthesize insights into frameworks for leadership",
        "Establish reusable research ops rituals",
      ],
    },
    postedAt: "2024-05-04T11:45:00Z",
  },
  {
    id: "frontend-staff",
    title: "Staff Frontend Engineer",
    company: "Northwind",
    location: "Hybrid · Toronto",
    type: "full-time",
    team: "Engineering",
    summary: "Own the design system and performance for our procurement suite.",
    tags: ["React", "Accessibility", "Design systems"],
    details: {
      intro:
        "Join a platform team responsible for component libraries serving 5 product surfaces.",
      responsibilities: [
        "Drive adoption of shared UI primitives",
        "Champion accessibility and performance budgets",
        "Mentor engineers across squads",
      ],
    },
    postedAt: "2024-05-01T09:30:00Z",
  },
  {
    id: "ops-contractor",
    title: "Operations Specialist",
    company: "Parcel",
    location: "Remote · Europe",
    type: "contract",
    team: "Operations",
    summary: "Coordinate launch logistics for micro-fulfillment centers.",
    tags: ["3-month", "Logistics", "Operations"],
    details: {
      intro:
        "Support a distributed ops team ensuring new partners go live on time.",
      responsibilities: [
        "Track readiness milestones",
        "Coordinate partner onboarding",
        "Report operational KPIs weekly",
      ],
    },
    postedAt: "2024-04-26T14:15:00Z",
  },
];

const filters = {
  query: "",
  chip: "all",
  location: "all",
  team: "all",
  type: "all",
  sort: "recent",
};

const elements = {
  jobList: document.getElementById("jobList"),
  jobTemplate: document.getElementById("jobCardTemplate"),
  resultCount: document.getElementById("resultCount"),
  searchInput: document.getElementById("searchInput"),
  chipGroup: document.getElementById("chipGroup"),
  locationSelect: document.getElementById("locationSelect"),
  teamSelect: document.getElementById("teamSelect"),
  typeSelect: document.getElementById("typeSelect"),
  clearFilters: document.getElementById("clearFilters"),
  sortBtn: document.getElementById("sortBtn"),
  jobPanel: document.getElementById("jobPanel"),
  panelTitle: document.getElementById("panelTitle"),
  panelCompany: document.getElementById("panelCompany"),
  panelTeam: document.getElementById("panelTeam"),
  panelTags: document.getElementById("panelTags"),
  panelDetails: document.getElementById("panelDetails"),
  postJobBtn: document.getElementById("postJobBtn"),
  saveBtn: document.getElementById("saveBtn"),
  applyBtn: document.getElementById("applyBtn"),
};

const chips = ["all", "Remote", "Hybrid", "Full time", "Contract", "Design", "Engineering", "Product"];

function populateSelect(selectElement, values) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    selectElement.appendChild(option);
  });
}

function initFilters() {
  const uniqueLocations = Array.from(new Set(jobData.map((job) => job.location)));
  const uniqueTeams = Array.from(new Set(jobData.map((job) => job.team)));

  populateSelect(elements.locationSelect, uniqueLocations);
  populateSelect(elements.teamSelect, uniqueTeams);

  const fragment = document.createDocumentFragment();
  chips.forEach((chip) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = chip === "all" ? "All roles" : chip;
    button.dataset.chip = chip.toLowerCase();
    if (filters.chip === button.dataset.chip) button.classList.add("active");
    button.addEventListener("click", () => {
      filters.chip = button.dataset.chip;
      renderChips();
      renderJobs();
    });
    fragment.appendChild(button);
  });
  elements.chipGroup.appendChild(fragment);
}

function renderChips() {
  elements.chipGroup.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", button.dataset.chip === filters.chip);
  });
}

function applyFilters(data) {
  let filtered = data.filter((job) => {
    const searchable = [job.title, job.company, job.summary, job.location, job.team]
      .join(" ")
      .toLowerCase();
    const matchQuery = searchable.includes(filters.query);

    const matchChip =
      filters.chip === "all" ||
      job.location.toLowerCase().includes(filters.chip) ||
      job.team.toLowerCase().includes(filters.chip) ||
      job.type.toLowerCase().includes(filters.chip);

    const matchLocation =
      filters.location === "all" || job.location === filters.location;
    const matchTeam = filters.team === "all" || job.team === filters.team;
    const matchType = filters.type === "all" || job.type === filters.type;

    return matchQuery && matchChip && matchLocation && matchTeam && matchType;
  });

  filtered.sort((a, b) => {
    const diff = new Date(b.postedAt) - new Date(a.postedAt);
    return filters.sort === "recent" ? diff : -diff;
  });

  return filtered;
}

function renderJobs() {
  const filtered = applyFilters(jobData);
  elements.resultCount.textContent = `${filtered.length} job${filtered.length === 1 ? "" : "s"}`;
  elements.jobList.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "No roles match your filters.";
    elements.jobList.appendChild(empty);
    elements.jobPanel.classList.remove("active");
    return;
  }

  const fragment = document.createDocumentFragment();

  filtered.forEach((job) => {
    const card = elements.jobTemplate.content.cloneNode(true);
    const article = card.querySelector(".job-card");
    article.dataset.id = job.id;
    article.querySelector(".company").textContent = job.company;
    article.querySelector(".title").textContent = job.title;
    article.querySelector(".summary").textContent = job.summary;
    article.querySelector(".location").textContent = job.location;
    article.querySelector(".team").textContent = job.team;
    article.querySelector(".type").textContent = job.type.replace("-", " ");
    const badge = article.querySelector(".badge");
    badge.style.visibility = job.featured ? "visible" : "hidden";

    article.addEventListener("click", () => {
      selectJob(job.id);
      document.querySelectorAll(".job-card").forEach((node) => {
        node.classList.toggle("active", node.dataset.id === job.id);
      });
    });

    fragment.appendChild(card);
  });

  elements.jobList.appendChild(fragment);

  if (!filters.activeJobId && filtered.length) {
    selectJob(filtered[0].id);
    document.querySelector(`.job-card[data-id="${filtered[0].id}"]`).classList.add("active");
  }
}

function renderPanel(job) {
  elements.panelTitle.textContent = job.title;
  elements.panelCompany.textContent = `${job.company} · ${job.location}`;
  elements.panelTeam.textContent = job.team;
  elements.panelTags.innerHTML = job.tags.map((tag) => `<span>${tag}</span>`).join("");
  const list = job.details.responsibilities
    .map((item) => `<li>${item}</li>`)
    .join("");
  elements.panelDetails.innerHTML = `
    <p>${job.details.intro}</p>
    <ul>${list}</ul>
  `;
  elements.jobPanel.classList.add("active");
}

function selectJob(id) {
  const job = jobData.find((role) => role.id === id);
  if (!job) return;
  filters.activeJobId = id;
  renderPanel(job);
}

function bindEvents() {
  elements.searchInput.addEventListener("input", (event) => {
    filters.query = event.target.value.trim().toLowerCase();
    renderJobs();
  });

  elements.locationSelect.addEventListener("change", (event) => {
    filters.location = event.target.value;
    renderJobs();
  });

  elements.teamSelect.addEventListener("change", (event) => {
    filters.team = event.target.value;
    renderJobs();
  });

  elements.typeSelect.addEventListener("change", (event) => {
    filters.type = event.target.value;
    renderJobs();
  });

  elements.clearFilters.addEventListener("click", () => {
    filters.query = "";
    filters.chip = "all";
    filters.location = "all";
    filters.team = "all";
    filters.type = "all";
    filters.activeJobId = null;
    elements.searchInput.value = "";
    elements.locationSelect.value = "all";
    elements.teamSelect.value = "all";
    elements.typeSelect.value = "all";
    renderChips();
    renderJobs();
  });

  elements.sortBtn.addEventListener("click", () => {
    filters.sort = filters.sort === "recent" ? "older" : "recent";
    elements.sortBtn.textContent = filters.sort === "recent" ? "Most recent" : "Oldest first";
    renderJobs();
  });

  elements.postJobBtn.addEventListener("click", () => {
    alert("Posting portal coming soon. Email talent@yourstudio.com meanwhile.");
  });

  elements.saveBtn.addEventListener("click", () => {
    if (!filters.activeJobId) return;
    elements.saveBtn.textContent = "Saved";
    setTimeout(() => (elements.saveBtn.textContent = "Save"), 1600);
  });

  elements.applyBtn.addEventListener("click", () => {
    if (!filters.activeJobId) return;
    alert("Application flow launching soon. For now, reach out to recruiting@jobboard.dev");
  });

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      elements.searchInput.focus();
    }
  });
}

function init() {
  initFilters();
  renderJobs();
  bindEvents();
}

init();
