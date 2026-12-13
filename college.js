"use strict";

const messages = document.querySelector("#messages");
const form = document.querySelector("#chat-form");
const input = document.querySelector("#chat-input");
const sendButton = form.querySelector(".send");
const suggestions = document.querySelector("#suggestions");

const fallbackAnswer = "SP College Assistant\n\nSorry, I don't have confirmed information about this question right now. Please contact the college office for accurate information.\n\nContact: +91 96947 78735\n\nEmail: info@sirohieducation.com";

const faqs = [
  {
    keywords: ["college name", "name of college", "which college is this", "college ka naam", "college ka naam kya hai"],
    answer: "Our college name is SP College, Sirohi."
  },
  {
    keywords: ["full address", "college address", "where is your college", "where is the college located", "college location", "college kidhar hai"],
    answer: "SP College is located at SP Universe, Sarvadham, opposite Police Line, Sirohi, Rajasthan – 307001."
  },
  {
    keywords: ["private or government", "government or private", "private college", "is it a government college"],
    answer: "SP College is a private educational institution."
  },
  {
    keywords: ["when was the college established", "college established", "established in", "foundation"],
    answer: "SP College was established in 2009 by Ajit Foundation."
  },
  {
    keywords: ["affiliated with mlsu", "mlsu affiliation", "which university is the college affiliated"],
    answer: "SP College is affiliated with Mohanlal Sukhadia University (MLSU), Udaipur, for relevant courses."
  },
  {
    keywords: ["college facilities", "facilities available", "what facilities", "campus facilities"],
    answer: "Campus facilities include a library, smart classrooms, Computer lab, laboratories, sports facilities, and transport."
  },
  {
    keywords: ["office hours", "college timings", "office timing", "when is the college open", "college opening hours"],
    answer: "The college office is open Monday to Saturday, 9:30 AM to 4:00 PM."
  },
  {
    keywords: ["open on sunday", "college open sunday", "sunday opening"],
    answer: "The college office is open Monday to Saturday. Please contact the college to ask about Sunday arrangements."
  },
  {
    keywords: ["college email", "college email address", "email address", "email of the college"],
    answer: "The college email address is info@sirohieducation.com."
  },
  {
    keywords: ["college phone number", "college contact number", "college number", "phone number", "contact number", "how can i call", "college phone"],
    answer: "You can call SP College at +91 96947 78735 or +91 95300 19309."
  },
  {
    keywords: ["principal email", "contact the principal", "email principal"],
    answer: "You can email the Principal at principal@sirohieducation.com."
  },
  {
    keywords: ["director email", "contact the director", "email director"],
    answer: "You can email the Director at director@sirohieducation.com."
  },
  {
    keywords: ["where is the college office", "office location", "where is office", "office kidhar hai", "find the office"],
    answer: "The administrative office is on the college campus. Please ask at the main reception for directions."
  },
  {
    keywords: ["where is the library", "where is library", "library location", "library kidhar hai", "where can i find the library", "library"],
    answer: "The college has a library facility. Please ask the reception or librarian for its exact location inside the campus."
  },
  {
    keywords: ["library hours", "library opening hours", "library timings", "library time"],
    answer: "Library opening hours is Monday to Saturday, 9:30 AM to 4:00 PM. Please confirm with the library staff."
  },
  {
    keywords: ["where is the computer lab", "computer lab location", "it lab location"],
    answer: "There is an IT lab on campus. Ask the Computer Department for directions."
  },
  {
    keywords: ["where is the science laboratory", "science lab location", "science laboratory location"],
    answer: "Please contact the Science Department or ask your teacher for the laboratory location."
  },
  {
    keywords: ["where is the principal office", "principal office location", "where is the staff room", "staff room location", "where are the restrooms", "restroom location", "where can i drink water", "drinking water"],
    answer: "Please ask the main reception or a campus staff member for directions."
  },
  {
    keywords: ["student parking", "where can i park", "parking location", "parking arrangements"],
    answer: "Please ask the security guard at the main entrance about student parking."
  },
  {
    keywords: ["college transport", "does the college provide transport", "transport routes", "transport fees"],
    answer: "SP College provides transport. Contact the college office for route and fee details."
  },
  {
    keywords: ["does the college offer bca", "does sp college offer bca", "bca course", "bachelor of computer applications", "bca available", "bca"],
    answer: "Yes, SP College offers a Bachelor of Computer Applications (BCA) course."
  },
  {
    keywords: ["bca duration", "how long is bca", "how many years is bca", "bca semesters"],
    answer: "BCA is a three-year course consisting of six semesters."
  },
  {
    keywords: ["bca eligibility", "eligibility for bca", "who can apply for bca", "bca after arts", "bca after commerce", "bca after science", "bca after agriculture"],
    answer: "Students who have passed Class 12 from any stream—Arts, Science, Commerce, or Agriculture—are eligible for BCA."
  },
  {
    keywords: ["bca medium", "bca medium of instruction", "language of instruction in bca"],
    answer: "The medium of instruction for BCA is English."
  },
  {
    keywords: ["bca subjects", "subjects in bca", "bca syllabus", "semester wise bca syllabus"],
    answer: "BCA covers computer applications and related subjects. Contact the Computer Department for the latest semester-wise syllabus."
  },
  {
    keywords: ["bca practical", "bca practical classes", "bca lab schedule"],
    answer: "Please contact the Computer Department for details about BCA practical classes and laboratory schedules."
  },
  {
    keywords: ["bca career", "jobs after bca", "career after bca", "what can i do after bca"],
    answer: "Career options after BCA include software development, web development, data analysis, database administration, networking, cybersecurity, and other IT-related jobs."
  },
  {
    keywords: ["bca fee", "bca fees", "first semester bca fee", "bca first sem fees", "annual bca fee", "total bca fee", "three year bca fee", "examination fees included", "extra bca charges"],
    answer: fallbackAnswer
  },
  {
    keywords: ["fee", "fees", "tuition fee", "tuition fees", "scholarship", "scholarships"],
    answer: fallbackAnswer
  },
  {
    keywords: ["how to apply for admission", "admission process", "how can i join", "apply for admission", "admission page"],
    answer: "You can apply through SP College's admission page: https://sirohieducation.com/admission/ or contact the admission office."
  },
  {
    keywords: ["are admissions open", "admission status", "admission last date", "late admission", "admission deadline"],
    answer: "For current admission status and deadlines, check SP College's admission page: https://sirohieducation.com/admission/"
  },
  {
    keywords: ["admission documents", "documents required for admission", "what documents for admission"],
    answer: "Students may generally need Class 10 and 12 marksheets, a transfer certificate, a migration certificate if applicable, photographs, and identity proof. Confirm the final list with the admission office."
  },
  {
    keywords: ["online admission", "admission form", "apply online"],
    answer: "Check SP College's admission page for the application process and form: https://sirohieducation.com/admission/"
  },
  {
    keywords: ["admission status check", "check my admission", "change course after admission", "scholarship", "scholarships"],
    answer: "Please contact the admission office for your application status, course-change rules, or current scholarship options and eligibility."
  },
  {
    keywords: ["which courses are available", "what courses are offered", "which courses offered", "courses offered", "course list", "list the courses", "available courses", "what courses do you offer"],
    answer: "SP College offers BCA, BA, B.Com, B.Sc., M.Sc., and D.Pharm programs."
  },
  {
    keywords: ["does the college offer ba", "does sp college offer ba", "ba course", "b a course", "bachelor of arts", "ba", "b a"],
    answer: "Yes, SP College offers BA (Bachelor of Arts). Contact admissions for available subjects and course details."
  },
  {
    keywords: ["does the college offer bcom", "does the college offer b com", "does sp college offer bcom", "bcom course", "b com course", "bachelor of commerce", "bcom", "b com"],
    answer: "Yes, SP College offers B.Com (Bachelor of Commerce). Contact admissions for course details."
  },
  {
    keywords: ["does the college offer bsc", "does the college offer b sc", "does sp college offer bsc", "bsc course", "b sc course", "bachelor of science", "bsc", "b sc"],
    answer: "Yes, SP College offers B.Sc. (Bachelor of Science). Contact admissions for available subjects and course details."
  },
  {
    keywords: ["does the college offer msc", "does the college offer m sc", "does sp college offer msc", "msc course", "m sc course", "master of science", "msc", "m sc"],
    answer: "Yes, SP College offers M.Sc. programs, including Chemistry, Zoology, and Botany. Contact admissions for current subject and course details."
  },
  {
    keywords: ["does the college offer d pharm", "does the college offer pharmacy", "d pharm course", "dpharm course", "diploma in pharmacy", "d pharm", "dpharm", "pharmacy course"],
    answer: "Yes, SP College offers D.Pharm (Diploma in Pharmacy). Contact admissions for course details."
  },
  {
    keywords: ["exam timetable", "exam schedule", "when are semester exams", "semester examination dates"],
    answer: "Check the college notice board, department announcements, or university exam portal. Examination dates follow the university academic calendar."
  },
  {
    keywords: ["where is my admit card", "admit card", "hall ticket", "exam result", "where can i check results", "college results"],
    answer: "For admit cards, contact the examination section or check the university examination portal. Check the university result portal for results."
  },
  {
    keywords: ["where can i get my syllabus", "course syllabus", "assignment submission", "submit assignments", "attendance issue", "low attendance"],
    answer: "Ask your department for the latest syllabus, and ask your subject teacher or department for assignment and attendance guidance."
  },
  {
    keywords: ["bonafide certificate", "transfer certificate", "correct my name", "name correction college records", "fee receipt"],
    answer: "Please contact the college office for certificate applications or record corrections. For a fee receipt, contact the accounts department."
  },
  {
    keywords: ["admission contact", "contact college for admission", "contact the college for admission", "admission phone"],
    answer: "Call the college at +91 96947 78735 or +91 95300 19309 for admission enquiries."
  },
  {
    keywords: ["complaint", "college feedback", "give feedback"],
    answer: "Please contact the college administration or use SP College's contact page: https://sirohieducation.com/contact-us/."
  },
  {
    keywords: ["technical problem", "it support", "computer department contact"],
    answer: "Please contact the Computer Department or IT support staff."
  },
  {
    keywords: ["college notices", "where can i find notices", "college announcements"],
    answer: "Check your department notice board or contact your department for college notices."
  },
  {
    keywords: ["meet my teacher", "meet the hod", "head of department", "find my teacher"],
    answer: "Please visit your respective department and ask the staff about your teacher's or Head of Department's availability."
  },
  {
    keywords: ["enter without id", "without an id card", "lost my id card", "lost id card"],
    answer: "Please contact campus security or the college office for entry rules or the ID card replacement procedure."
  },
  {
    keywords: ["sports facility", "sports facilities", "college events", "cultural activities", "placement assistance", "college placement"],
    answer: "SP College has sports facilities, events and cultural activities, and placement support. Contact the relevant department for current details."
  },
  {
    keywords: ["does the college have wifi", "college wifi", "hostel facility", "college hostel", "is there a canteen", "college canteen", "parents visit", "visitor arrangements", "lost item", "found an item"],
    answer: "Please contact the college office or administration to confirm current availability and arrangements."
  },
  {
    keywords: ["hello", "hi", "hii", "hey", "good morning", "good afternoon", "good evening"],
    answer: "Welcome! I'm SP College Assistant. Ask me about admissions, courses, fees, the library, examinations or campus services."
  },
  {
    keywords: ["thank", "thanks", "thx", "thank you"],
    answer: "You're welcome! Contact the college office for the latest details on information that may change."
  }
];

let isReplying = false;

function normalize(text) {
  return text
    .toLowerCase()
    // Remove all characters except Unicode letters, numbers, whitespace, and hyphens
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function findAnswer(question) {
  const normalizedQuestion = ` ${normalize(question)} `;
  let bestMatch = null;
  let bestScore = 0;

  for (const faq of faqs) {
    const matchedKeywords = faq.keywords.filter((keyword) => {
      const term = normalize(keyword);
      return normalizedQuestion.includes(` ${term} `);
    });
    const score = matchedKeywords.reduce((longest, keyword) => {
      return Math.max(longest, normalize(keyword).length);
    }, 0);

    if (score > bestScore) {
      bestScore = score;
      bestMatch = faq;
    }
  }

  return bestMatch ? bestMatch.answer : fallbackAnswer;
}

function addMessage(text, sender) {
  const row = document.createElement("div");
  row.className = `message-row ${sender}`;

  if (sender === "assistant") {
    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = "✦";
    row.append(avatar);
  }

  const content = document.createElement("div");
  content.className = "message-content";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  const time = document.createElement("p");
  time.className = "message-time";
  time.textContent = `${sender === "assistant" ? "SP College Assistant" : "You"} · ${new Intl.DateTimeFormat([], {
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date())}`;

  content.append(bubble, time);
  row.append(content);
  messages.append(row);
  messages.scrollTop = messages.scrollHeight;
}

function createTypingIndicator() {
  const row = document.createElement("div");
  row.className = "message-row";
  row.setAttribute("role", "status");
  row.setAttribute("aria-label", "Assistant is typing");

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = "✦";

  const bubble = document.createElement("div");
  bubble.className = "bubble";

  const dots = document.createElement("div");
  dots.className = "typing";
  dots.setAttribute("aria-hidden", "true");

  for (let index = 0; index < 3; index += 1) {
    dots.append(document.createElement("span"));
  }

  bubble.append(dots);
  row.append(avatar, bubble);
  return row;
}

function submitQuestion(question) {
  const cleanQuestion = question.trim().slice(0, 300);
  if (!cleanQuestion || isReplying) return;

  isReplying = true;
  input.disabled = true;
  sendButton.disabled = true;
  if (suggestions.isConnected) {
    suggestions.remove();
  }

  addMessage(cleanQuestion, "user");
  input.value = "";

  const typingRow = createTypingIndicator();
  messages.append(typingRow);
  messages.scrollTop = messages.scrollHeight;

  window.setTimeout(() => {
    typingRow.remove();
    addMessage(findAnswer(cleanQuestion), "assistant");
    isReplying = false;
    input.disabled = false;
    sendButton.disabled = false;
    input.focus();
  }, 350);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = input.value.trim();
  if (!question) {
    input.value = "";
    input.focus();
    return;
  }
  submitQuestion(question);
});

suggestions.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("button[data-question]");
  if (button) submitQuestion(button.dataset.question);
});
