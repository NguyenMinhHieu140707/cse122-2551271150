const dateForm = document.getElementById("date-form");
const dayInput = document.getElementById("day-input");
const monthInput = document.getElementById("month-input");
const yearInput = document.getElementById("year-input");

const calendarYear = document.getElementById("calendar-year");
const calendarMonth = document.getElementById("calendar-month");
const calendarDay = document.getElementById("calendar-day");
const calendarWeekday = document.getElementById("calendar-weekday");
const greeting = document.getElementById("greeting");

function updateCalendar(day, month, year) {
  const date = new Date(year, month - 1, day);
  const weekday = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long",
  }).format(date);

  calendarYear.textContent = String(year);
  calendarMonth.textContent = `Tháng ${month}`;
  calendarDay.textContent = String(day);
  calendarWeekday.textContent =
    weekday.charAt(0).toLocaleUpperCase("vi-VN") + weekday.slice(1);
}

function updateGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    greeting.textContent = "Chào buổi sáng!";
  } else if (hour < 18) {
    greeting.textContent = "Chào buổi chiều!";
  } else {
    greeting.textContent = "Chào buổi tối!";
  }
}

dateForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const day = Number(dayInput.value);
  const month = Number(monthInput.value);
  const year = Number(yearInput.value);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    dayInput.setCustomValidity("Ngày không hợp lệ trong tháng đã chọn.");
    dayInput.reportValidity();
    return;
  }

  dayInput.setCustomValidity("");
  updateCalendar(day, month, year);
});

dayInput.addEventListener("input", () => {
  dayInput.setCustomValidity("");
});

updateCalendar(24, 12, 2026);
updateGreeting();
