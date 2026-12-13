// EDIT YOUR DETAILS HERE
const student = {
  name: "Raymond Cullo",
  tagline: "Building My Future, One Line of Code at a Time.",
  about: "I am a 3rd-year Information Technology student passionate about technology, programming, and creating innovative digital solutions. I enjoy learning new technologies, developing projects, and improving my skills to become a professional IT developer..",
  email: "raymond.cullo@hcdc.edu.ph",
  skills: [["HTML", 85], ["CSS", 75], ["JavaScript", 65], ["Java", 55]],
  education: [
    {
      level: "College",
      program: "Bachelor of Science in Information Technology",
      school: "Holy Cross of Davao College",
      status: "Currently studying",
      detail: "3rd Year College | 2026-Present"
    },
    {
      level: "Senior High School",
      school: "Holy Cross College of Sasa",
      status: "Graduated",
      detail: "2021"
    },
    {
      level: "Junior High School",
      school: "Holy Cross of Sasa College",
      status: "Completed",
      detail: "2014"
    },
    {
      level: "Elementary School",
      school: "AFPLC Elementary School",
      status: "Completed"
    }
  ],
  hobbies: [
    "Playing online games",
    "Learning programming",
    "Exploring technology",
    "Watching movies",
    "Listening to music"
  ],
  certificates: [
    {
      title: "JavaScript Essentials 1",
      issuer: "Cisco Networking Academy",
      date: "19 May 2026",
      file: "javascript-essentials-1.pdf",
      format: "pdf"
    },
    {
      title: "Certificate of Completion",
      issuer: "World of Adventures Travel and Tours",
      date: "27 November 2026",
      file: "travel-tour-completion.png",
      description: "Educational tour in Cebu City, 25-27 November 2026.",
      format: "image"
    }
  ]
};

const $ = (selector) => document.querySelector(selector);

// Create an element with text (safer than innerHTML)
function make(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}

// 1. Fill in text
document.querySelectorAll("[data-text]").forEach((el) => {
  el.textContent = student[el.dataset.text];
});
$("#year").textContent = new Date().getFullYear();

// 2. Skills
student.skills.forEach(([name, level]) => {
  const item = make("li");
  const label = make("span");
  label.append(make("b", name), make("em", level + "%"));
  const bar = make("progress");
  bar.max = 100;
  bar.value = level;
  bar.setAttribute("aria-label", name);
  item.append(label, bar);
  $("#skillList").append(item);
});

// 3. Education
student.education.forEach((education) => {
  const card = make("article", "", "education-card");
  card.append(make("p", education.level, "education-level"));
  card.append(make("h3", education.program || education.school));
  if (education.program) card.append(make("p", education.school, "education-school"));
  const details = [education.status, education.detail].filter(Boolean).join(" | ");
  card.append(make("p", details, "education-detail"));
  $("#educationList").append(card);
});

// 4. Hobbies
student.hobbies.forEach((hobby) => {
  $("#hobbyList").append(make("li", hobby));
});

// 5. Certificates
student.certificates.forEach((certificate) => {
  const card = make("article", "", "certificate");
  const preview = certificate.format === "pdf" ? make("iframe") : make("img");
  preview.src = certificate.file;
  preview.title = certificate.title;
  preview.loading = "lazy";
  if (certificate.format === "image") {
    preview.alt = certificate.title + " issued by " + certificate.issuer;
  }
  card.append(
    preview,
    make("h3", certificate.title),
    make("p", certificate.issuer),
    make("small", certificate.date)
  );
  if (certificate.description) card.append(make("p", certificate.description));
  const link = make("a", "View certificate");
  link.href = certificate.file;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  card.append(link);
  $("#certificateList").append(card);
});

// 6. Dark / light mode
const root = document.documentElement;
const isDark = () =>
  root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
const labelTheme = () => ($("#themeBtn").textContent = isDark() ? "Light mode" : "Dark mode");

$("#themeBtn").addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  labelTheme();
});
labelTheme();

// 7. Mobile menu
function setMenu(open) {
  $("#nav").classList.toggle("open", open);
  $("#menuBtn").setAttribute("aria-expanded", open);
}
$("#menuBtn").addEventListener("click", () => setMenu(!$("#nav").classList.contains("open")));
$("#nav").addEventListener("click", () => setMenu(false));
