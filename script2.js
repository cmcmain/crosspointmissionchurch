document.addEventListener("DOMContentLoaded", () => {
  const calendar = document.getElementById('calendar');
  const monthYear = document.getElementById('monthYear');
  const prevMonth = document.getElementById('prevMonth');
  const nextMonth = document.getElementById('nextMonth');
  const devotionText = document.getElementById('devotionText');
  const selectedDate = document.getElementById('selectedDate');

  let today = new Date();
  let currentMonth = today.getMonth();
  let currentYear = today.getFullYear();

  // Dummy devotional data
  const devotions = {
    "2026-03-01": "WORSHIP SERVICE",
    "2026-03-02": "PSALM 50",
    "2026-03-03": "PSALM 51",
    "2026-03-04": "PSALM 52",
    "2026-03-05": "PSALM 53",
    "2026-03-06": "PSALM 54",
    "2026-03-07": "PSALM 55",
    "2026-03-08": "WORSHIP SERVICE",
    "2026-03-09": "PSALM 56",
    "2026-03-10": "PSALM 57",
    "2026-03-11": "PSALM 58",
    "2026-03-12": "PSALM 59",
    "2026-03-13": "PSALM 60",
    "2026-03-14": "PSALM 61",
    "2026-03-15": "WORSHIP SERVICE",
    "2026-03-16": "PSALM 62",
    "2026-03-17": "PSALM 63",
    "2026-03-18": "PSALM 64",
    "2026-03-19": "PSALM 65",
    "2026-03-20": "PSALM 66",
    "2026-03-21": "PSALM 67",
    "2026-03-22": "WORSHIP SERVICE",
    "2026-03-23": "PSALM 68:1-14",
    "2026-03-24": "PSALM 68:15-35",
    "2026-03-25": "PSALM 69:1-21",
    "2026-03-26": "PSALM 69:22-35",
    "2026-03-27": "PSALM 70",
    "2026-03-28": "PSALM 71",
    "2026-03-29": "WORSHIP SERVICE",
    "2026-03-30": "PSALM 72",
    "2026-03-31": "PSALM 73",
  };

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function renderCalendar(month, year) {
  calendar.innerHTML = '';

  // Display Month and Year sa taas
  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  monthYear.innerText = `${monthNames[month]} ${year}`;

  // Day names header
  dayNames.forEach(day => {
    const cell = document.createElement('div');
    cell.className = 'calendar-cell header-cell';
    cell.innerText = day;
    calendar.appendChild(cell);
  });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement('div');
    empty.className = 'calendar-cell empty-cell';
    calendar.appendChild(empty);
  }

  // Add day cells AND hiGHLIGHT THE DAY TO DAY
for (let date = 1; date <= daysInMonth; date++) {
  const cell = document.createElement('div');
  cell.className = 'calendar-cell';
  cell.innerText = date;

  const fullDate = `${year}-${String(month + 1).padStart(2,'0')}-${String(date).padStart(2,'0')}`;

  // Highlight today's date
  const todayDate = new Date();
  if (
    date === todayDate.getDate() &&
    month === todayDate.getMonth() &&
    year === todayDate.getFullYear()
  ) {
    cell.classList.add('today');
  }

  cell.addEventListener('click', () => {
    selectedDate.innerText = fullDate;
    devotionText.innerText = devotions[fullDate] || "No devotional for today.";
    const modal = new bootstrap.Modal(document.getElementById('devotionModal'));
    modal.show();
  });

  calendar.appendChild(cell);
}

  // Empty cells at the end to complete last row (optional)
  const totalCells = firstDay + daysInMonth;
  const remaining = 7 - (totalCells % 7);
  if (remaining < 7) {
    for (let i = 0; i < remaining; i++) {
      const empty = document.createElement('div');
      empty.className = 'calendar-cell empty-cell';
      calendar.appendChild(empty);
    }
  }
}

  // Navigation
  prevMonth.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {
      currentMonth = 11;
      currentYear--;
    }
    renderCalendar(currentMonth, currentYear);
  });

  nextMonth.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) {
      currentMonth = 0;
      currentYear++;
    }
    renderCalendar(currentMonth, currentYear);
  });

  // Initial render
  renderCalendar(currentMonth, currentYear);
});