const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  mainNav.classList.toggle("open", !isOpen);
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

const signalContent = {
  engagement: {
    title: "Engagement is slipping.",
    description: "People seem less connected to their work than they did before.",
    questions: [
      "Have responsibilities changed faster than the team has been able to adapt?",
      "Do people see a meaningful path for growth and development?",
      "Are managers equipped to support a growing team?"
    ]
  },
  silence: {
    title: "The room goes quiet.",
    description: "People have stopped speaking up, asking questions or challenging ideas.",
    questions: [
      "Do people feel safe disagreeing with someone more senior?",
      "Have past reactions to feedback taught the team to stay quiet?",
      "Are meetings structured in a way that makes participation easier?"
    ]
  },
  turnover: {
    title: "People start leaving.",
    description: "Attrition is increasing, but the headline number doesn't explain the reasons.",
    questions: [
      "Are employees leaving roles, managers or the conditions around their work?",
      "Do people understand what growth could look like inside the organization?",
      "Have recent changes affected trust, workload or a sense of belonging?"
    ]
  }
};

const signalTitle = document.querySelector("#signalTitle");
const signalDesc = document.querySelector("#signalDesc");
const questionList = document.querySelector("#questionList");
const signalChoices = document.querySelectorAll(".signal-choice");

signalChoices.forEach(button => {
  button.addEventListener("click", () => {
    const selected = signalContent[button.dataset.signal];
    if (!selected) return;

    signalChoices.forEach(choice => {
      const active = choice === button;
      choice.classList.toggle("active", active);
      choice.setAttribute("aria-pressed", String(active));
    });

    signalTitle.textContent = selected.title;
    signalDesc.textContent = selected.description;
    questionList.replaceChildren();

    selected.questions.forEach((question, index) => {
      const article = document.createElement("article");
      const number = document.createElement("span");
      const text = document.createElement("p");
      const marker = document.createElement("b");

      number.textContent = String(index + 1).padStart(2, "0");
      text.textContent = question;
      marker.textContent = "+";
      article.append(number, text, marker);
      questionList.append(article);
    });
  });
});

const progressBar = document.querySelector("#progressBar");
const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
};
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
document.querySelector("#year").textContent = new Date().getFullYear();
