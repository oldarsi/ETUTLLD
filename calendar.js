// calendar.js - Calendar Logic and Event Management

// 📅 WAKALAR MAGLUMAT BAZASY
// Format: 'YYYY-MM-DD': ['Waka 1', 'Waka 2']
// Aýlar 0-dan başlaýar (0 = Ýanwar, 11 = Dekabr)

const events = {
    // Mysal wakalar:
    '2025-11-01': ['1st Year Football Tournament (10:00 AM)', 'Faculty Meeting (2:00 PM)'],
    '2025-11-05': ['Open Lecture: AI & Future Technology (1:00 PM)'],
    '2025-11-13': ['Today is the Day! (6:00 PM)'], // Häzirki gün (13-nji Noýabr 2025)
    '2025-12-15': ['Winter Exams Start (All Faculties)'],
    '2026-01-01': ['New Year Holiday']
    // Täze wakalary şu ýere goşuň
};

let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const today = new Date(); // Bugüni bellenen gün

// --- Kalendary Dorediji Funksiýa ---
function renderCalendar(month, year) {
    const calendarDays = document.getElementById('calendarDays');
    const monthYear = document.getElementById('monthYear');
    
    // Header-i sazla
    monthYear.textContent = `${monthNames[month]} ${year}`;
    
    // Öňki günleri arassala
    calendarDays.innerHTML = '';

    const firstDay = new Date(year, month, 1).getDay(); // Aýyň ilkinji güni (0 = Sunday, 6 = Saturday)
    const daysInMonth = new Date(year, month + 1, 0).getDate(); // Aýdaky gün sany

    // Boş günleri goş (Öňki aýdan galan günleri)
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.classList.add('calendar-day', 'empty-day');
        calendarDays.appendChild(emptyDay);
    }

    // Aýdaky günleri goş
    for (let day = 1; day <= daysInMonth; day++) {
        const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayElement = document.createElement('div');
        dayElement.classList.add('calendar-day');
        dayElement.textContent = day;
        dayElement.setAttribute('data-date', dateString);

        // Häzirki güni bellemek
        if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            dayElement.classList.add('current-day');
        }

        // Wakasy bar bolan güni bellemek
        if (events[dateString]) {
            dayElement.classList.add('event-day');
            dayElement.addEventListener('click', () => displayEvents(dateString, day));
        } else {
             // Wakasy bolmadyk günleriň hem saýlanmagyna rugsat bermek
             dayElement.addEventListener('click', () => displayEvents(dateString, day));
        }

        calendarDays.appendChild(dayElement);
    }
    
    // Default görkezmegi arassalamak
    document.getElementById('eventDetails').innerHTML = '<h4>Select a highlighted date to see events.</h4>';
}


// --- Wakalary Görkezýän Funksiýa ---
function displayEvents(dateString, day) {
    const eventDetails = document.getElementById('eventDetails');
    const eventList = events[dateString];
    
    let html = `<h4>Events for ${day} ${monthNames[currentMonth]}, ${currentYear}:</h4>`;

    if (eventList && eventList.length > 0) {
        html += '<ul>';
        eventList.forEach(event => {
            html += `<li><i class="fas fa-calendar-check"></i> ${event}</li>`;
        });
        html += '</ul>';
    } else {
        html += '<p>No scheduled events for this day.</p>';
    }

    eventDetails.innerHTML = html;
}

// --- Aý Çalşyrmak Funksiýalary ---
document.getElementById('prevMonth').addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar(currentMonth, currentYear);
});

document.getElementById('nextMonth').addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar(currentMonth, currentYear);
});


// Ilkinji Kalendary Ýükle
document.addEventListener('DOMContentLoaded', () => {
    renderCalendar(currentMonth, currentYear);
});