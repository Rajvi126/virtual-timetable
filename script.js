// Subject Database
const subjects = {
  "Math": { teacher: "Dr. Mehta", time: "9:00–10:00 AM", room: "101", link: "#" },
  "Science": { teacher: "Ms. Rao", time: "10:00–11:00 AM", room: "102", link: "#" },
  "English": { teacher: "Mr. Sharma", time: "11:00–12:00 PM", room: "103", link: "#" },
  "History": { teacher: "Mrs. Kapoor", time: "12:00–1:00 PM", room: "104", link: "#" },
  "Computer": { teacher: "Dr. Singh", time: "2:00–3:00 PM", room: "Lab 1", link: "#" },
  "Sports": { teacher: "Coach Verma", time: "3:00–4:00 PM", room: "Ground", link: "#" },
  "Break": { teacher: "—", time: "1:00–2:00 PM", room: "Cafeteria", link: "#" }
};

// Popup Elements
const popup = document.getElementById("popup");
const subjectName = document.getElementById("subjectName");
const teacher = document.getElementById("teacher");
const time = document.getElementById("time");
const room = document.getElementById("room");
const link = document.getElementById("link");
const closeBtn = document.getElementById("closeBtn");

// Show Popup
document.querySelectorAll(".subject").forEach(cell => {
  cell.addEventListener("click", () => {
    const subject = cell.dataset.subject;
    const details = subjects[subject];

    subjectName.textContent = subject;
    teacher.textContent = details.teacher;
    time.textContent = details.time;
    room.textContent = details.room;
    link.href = details.link;

    popup.style.display = "flex";
  });
});

// Close Popup
closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});
window.addEventListener("click", (e) => {
  if (e.target === popup) popup.style.display = "none";
});

// Highlight Current Period
function highlightCurrentPeriod() {
  const now = new Date();
  const hour = now.getHours();
  let currentSlot;

  if (hour >= 9 && hour < 10) currentSlot = 1;
  else if (hour >= 10 && hour < 11) currentSlot = 2;
  else if (hour >= 11 && hour < 12) currentSlot = 3;
  else if (hour >= 12 && hour < 13) currentSlot = 4;
  else if (hour >= 13 && hour < 14) currentSlot = 5;
  else if (hour >= 14 && hour < 15) currentSlot = 6;
  else if (hour >= 15 && hour < 16) currentSlot = 7;
  else if (hour >= 16 && hour < 17) currentSlot = 8;
  else if (hour >= 17 && hour < 18) currentSlot = 9;

  if (currentSlot) {
    const rows = document.querySelectorAll("tbody tr");
    rows.forEach(row => {
      row.cells[currentSlot].classList.add("active-period");
    });
  }
}
highlightCurrentPeriod();

// Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = 
    document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
});
