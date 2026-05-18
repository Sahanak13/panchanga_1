'use client';

export default function AlmanacPage() {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Hindi Almanac</title>
        <style dangerouslySetInnerHTML={{ __html: `
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          :root {
            --primary: #D4690E;
            --secondary: #2C3E50;
            --accent: #C41E3A;
            --light: #FFF8E7;
            --dark: #1A1A1A;
            --border: #E8D5C4;
          }

          html, body {
            background: var(--light);
            color: var(--secondary);
            font-family: 'Georgia', serif;
            line-height: 1.6;
          }

          body {
            min-height: 100vh;
            overflow-x: hidden;
          }

          .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
          }

          header {
            background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
            color: white;
            padding: 40px 20px;
            text-align: center;
            border-bottom: 4px solid var(--accent);
            margin-bottom: 40px;
          }

          header h1 {
            font-size: 3em;
            margin-bottom: 10px;
            font-weight: normal;
            letter-spacing: 2px;
          }

          header p {
            font-size: 1.1em;
            opacity: 0.95;
            font-style: italic;
          }

          .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 25px;
            margin-bottom: 30px;
          }

          .card {
            background: white;
            border-radius: 8px;
            padding: 30px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            border-left: 4px solid var(--primary);
            transition: transform 0.3s, box-shadow 0.3s;
          }

          .card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
          }

          .card h2 {
            color: var(--primary);
            font-size: 1.5em;
            margin-bottom: 20px;
            font-weight: normal;
            border-bottom: 2px solid var(--border);
            padding-bottom: 10px;
          }

          .date-display {
            display: flex;
            justify-content: space-between;
            gap: 20px;
            margin-bottom: 15px;
          }

          .date-item {
            flex: 1;
          }

          .date-label {
            font-size: 0.85em;
            color: var(--primary);
            text-transform: uppercase;
            letter-spacing: 1px;
            font-weight: bold;
            margin-bottom: 8px;
          }

          .date-value {
            font-size: 1.8em;
            color: var(--secondary);
            font-weight: bold;
          }

          .lunar-phase {
            text-align: center;
          }

          .moon {
            font-size: 5em;
            margin: 20px 0;
          }

          .moon-info {
            color: var(--secondary);
            font-size: 0.95em;
          }

          .festival-list, .muhurt-list, .zodiac-list {
            list-style: none;
          }

          .festival-item, .muhurt-item, .zodiac-item {
            padding: 15px;
            background: #f9f6f1;
            margin-bottom: 12px;
            border-radius: 6px;
            border-left: 3px solid var(--accent);
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .festival-name, .muhurt-name {
            font-weight: bold;
            color: var(--secondary);
          }

          .festival-date, .muhurt-time {
            font-size: 0.85em;
            color: var(--primary);
            text-align: right;
          }

          .zodiac-name {
            font-weight: bold;
            color: var(--secondary);
            margin-bottom: 5px;
          }

          .zodiac-dates {
            font-size: 0.85em;
            color: var(--primary);
          }

          .zodiac-traits {
            font-size: 0.9em;
            color: #666;
            margin-top: 8px;
          }

          .calendar-nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 25px;
          }

          .nav-btn {
            background: var(--primary);
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 4px;
            cursor: pointer;
            font-size: 0.95em;
            transition: background 0.3s;
          }

          .nav-btn:hover {
            background: var(--secondary);
          }

          .current-month {
            font-size: 1.3em;
            color: var(--secondary);
            font-weight: bold;
          }

          .calendar {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
            background: white;
          }

          .calendar th {
            background: var(--primary);
            color: white;
            padding: 12px;
            font-weight: normal;
            text-align: center;
          }

          .calendar td {
            padding: 12px;
            text-align: center;
            border: 1px solid var(--border);
            height: 40px;
          }

          .calendar td.empty {
            background: #f9f6f1;
          }

          .calendar td.today {
            background: var(--accent);
            color: white;
            font-weight: bold;
            border-radius: 4px;
          }

          .hindi-text {
            font-family: 'Noto Sans Devanagari', Arial, sans-serif;
            color: var(--primary);
            font-weight: bold;
            margin-top: 5px;
          }

          footer {
            text-align: center;
            padding: 30px 20px;
            color: #666;
            font-size: 0.9em;
            border-top: 1px solid var(--border);
            margin-top: 40px;
          }

          @media (max-width: 768px) {
            header h1 {
              font-size: 2em;
            }

            .grid {
              grid-template-columns: 1fr;
            }

            .date-display {
              flex-direction: column;
            }
          }
        ` }} />
      </head>
      <body>
        <header>
          <h1>हिंदू पंचांग</h1>
          <p>Hindu Almanac - Traditional Calendar & Auspicious Timings</p>
        </header>

        <div className="container">
          <div className="grid">
            {/* Current Date Card */}
            <div className="card">
              <h2>Today's Date</h2>
              <div className="date-display">
                <div className="date-item">
                  <div className="date-label">Gregorian</div>
                  <div className="date-value" id="gregorianDate"></div>
                  <div className="hindi-text" id="gregorianDateHindi"></div>
                </div>
                <div className="date-item">
                  <div className="date-label">Hindu Calendar</div>
                  <div className="date-value" id="hinduDate"></div>
                  <div className="hindi-text" id="hinduDateHindi"></div>
                </div>
              </div>
              <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '15px 0' }} />
              <div id="dayInfo" style={{ fontSize: '0.95em', color: 'var(--secondary)' }}></div>
            </div>

            {/* Lunar Phase Card */}
            <div className="card">
              <h2>Lunar Phase</h2>
              <div className="lunar-phase">
                <div className="moon" id="moonPhase">🌕</div>
                <div id="moonName" style={{ fontSize: '1.2em', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '10px' }}></div>
                <div className="moon-info" id="moonInfo"></div>
              </div>
            </div>

            {/* Zodiac Card */}
            <div className="card">
              <h2>Zodiac Signs (Rashi)</h2>
              <ul className="zodiac-list" id="zodiacList"></ul>
            </div>
          </div>

          {/* Calendar Card */}
          <div className="card" style={{ gridColumn: '1 / -1' }}>
            <h2>Calendar</h2>
            <div className="calendar-nav">
              <button className="nav-btn" onClick="previousMonth()">← Previous</button>
              <div className="current-month" id="currentMonth"></div>
              <button className="nav-btn" onClick="nextMonth()">Next →</button>
            </div>
            <table className="calendar" id="calendarTable"></table>
          </div>

          {/* Festivals Card */}
          <div className="card">
            <h2>Upcoming Festivals</h2>
            <ul className="festival-list" id="festivalList"></ul>
          </div>

          {/* Auspicious Timings Card */}
          <div className="card">
            <h2>Auspicious Timings (Muhurt)</h2>
            <ul className="muhurt-list" id="muhurtList"></ul>
          </div>
        </div>

        <footer>
          <p>Panchang - Traditional Hindu Calendar System</p>
          <p style={{ marginTop: '10px', fontSize: '0.85em' }}>This app provides general astrological information. Consult a professional astrologer for detailed guidance.</p>
        </footer>

        <script dangerouslySetInnerHTML={{ __html: `
          // Indian months and zodiac data
          const hindiMonths = ['चैत्र', 'वैशाख', 'ज्येष्ठ', 'आषाढ़', 'श्रावण', 'भाद्रपद', 'आश्विन', 'कार्तिक', 'मार्गशीर्ष', 'पौष', 'माघ', 'फाल्गुन'];
          const englishMonthsHindi = ['Chaitra', 'Vaishakh', 'Jyeshtha', 'Ashadh', 'Shravan', 'Bhadrapad', 'Ashwin', 'Kartik', 'Margshirsh', 'Paush', 'Magh', 'Phalgun'];

          const rashis = [
            { name: 'मेष (Aries)', dates: 'Mar 21 - Apr 19', element: 'Fire', ruler: 'Mars', traits: 'Courageous, Energetic' },
            { name: 'वृष (Taurus)', dates: 'Apr 20 - May 20', element: 'Earth', ruler: 'Venus', traits: 'Stable, Reliable' },
            { name: 'मिथुन (Gemini)', dates: 'May 21 - Jun 20', element: 'Air', ruler: 'Mercury', traits: 'Communicative, Witty' },
            { name: 'कर्क (Cancer)', dates: 'Jun 21 - Jul 22', element: 'Water', ruler: 'Moon', traits: 'Intuitive, Caring' },
            { name: 'सिंह (Leo)', dates: 'Jul 23 - Aug 22', element: 'Fire', ruler: 'Sun', traits: 'Confident, Creative' },
            { name: 'कन्या (Virgo)', dates: 'Aug 23 - Sep 22', element: 'Earth', ruler: 'Mercury', traits: 'Analytical, Practical' },
            { name: 'तुला (Libra)', dates: 'Sep 23 - Oct 22', element: 'Air', ruler: 'Venus', traits: 'Balanced, Diplomatic' },
            { name: 'वृश्चिक (Scorpio)', dates: 'Oct 23 - Nov 21', element: 'Water', ruler: 'Mars', traits: 'Intense, Passionate' },
            { name: 'धनु (Sagittarius)', dates: 'Nov 22 - Dec 21', element: 'Fire', ruler: 'Jupiter', traits: 'Optimistic, Adventurous' },
            { name: 'मकर (Capricorn)', dates: 'Dec 22 - Jan 19', element: 'Earth', ruler: 'Saturn', traits: 'Disciplined, Ambitious' },
            { name: 'कुंभ (Aquarius)', dates: 'Jan 20 - Feb 18', element: 'Air', ruler: 'Saturn', traits: 'Innovative, Independent' },
            { name: 'मीन (Pisces)', dates: 'Feb 19 - Mar 20', element: 'Water', ruler: 'Jupiter', traits: 'Compassionate, Artistic' }
          ];

          const festivals = [
            { name: 'Holi - Festival of Colors', date: 'Mar 25, 2025', hindi: 'होली' },
            { name: 'Rama Navami', date: 'Apr 8, 2025', hindi: 'राम नवमी' },
            { name: 'Diwali - Festival of Lights', date: 'Nov 1, 2025', hindi: 'दिवाली' },
            { name: 'Dussehra', date: 'Oct 2, 2025', hindi: 'दशहरा' },
            { name: 'Navratri', date: 'Sep 22, 2025', hindi: 'नवरात्रि' },
            { name: 'Makar Sankranti', date: 'Jan 14, 2025', hindi: 'मकर संक्रांति' },
            { name: 'Karva Chauth', date: 'Oct 29, 2025', hindi: 'करवा चौथ' },
            { name: 'Janmashtami', date: 'Aug 16, 2025', hindi: 'जन्माष्टमी' }
          ];

          const muhurts = [
            { name: 'Brahma Muhurt', time: '4:24 AM - 5:12 AM', benefit: 'Meditation, Study' },
            { name: 'Abhijit Muhrt', time: '12:00 PM - 12:48 PM', benefit: 'Important Work, Rituals' },
            { name: 'Godhuli Muhrt', time: '6:00 PM - 6:48 PM', benefit: 'Worship, Prayers' },
            { name: 'Amrit Vela', time: '3:36 AM - 4:48 AM', benefit: 'Spiritual Practice' }
          ];

          let currentDate = new Date();

          // Initialize the app
          function init() {
            updateDateDisplay();
            updateLunarPhase();
            updateZodiacSigns();
            updateFestivals();
            updateMuhurts();
            generateCalendar();
          }

          // Update current date display
          function updateDateDisplay() {
            const now = new Date();
            
            // Gregorian date
            const gregorianOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            const gregorianDate = now.toLocaleDateString('en-US', gregorianOptions);
            document.getElementById('gregorianDate').textContent = now.getDate();
            document.getElementById('gregorianDateHindi').textContent = now.toLocaleDateString('en-US', { month: 'short' }) + ' ' + now.getFullYear();
            
            // Hindu calendar approximation (simplified)
            const hinduDate = calculateHinduDate(now);
            document.getElementById('hinduDate').textContent = hinduDate.date;
            document.getElementById('hinduDateHindi').textContent = hinduDate.monthHindi + ' (' + hinduDate.monthEnglish + ')';
            
            // Day info
            const dayName = now.toLocaleDateString('en-US', { weekday: 'long' });
            const dayHindi = getDayHindi(dayName);
            document.getElementById('dayInfo').innerHTML = '<strong>' + dayName + '</strong> (' + dayHindi + ')<br>Day of ' + getWeekdayRuler(dayName);
          }

          // Calculate Hindu date (simplified)
          function calculateHinduDate(date) {
            const daysOffset = getDayOfYear(date) - 80; // Approximation
            const day = ((daysOffset % 30) + 30) % 30 || 30;
            const month = Math.floor((daysOffset / 30) % 12);
            
            return {
              date: day,
              month: month,
              monthEnglish: englishMonthsHindi[month],
              monthHindi: hindiMonths[month]
            };
          }

          function getDayOfYear(date) {
            const start = new Date(date.getFullYear(), 0, 0);
            const diff = date - start;
            return Math.floor(diff / 86400000);
          }

          function getDayHindi(dayName) {
            const daysHindi = {
              'Sunday': 'रविवार',
              'Monday': 'सोमवार',
              'Tuesday': 'मंगलवार',
              'Wednesday': 'बुधवार',
              'Thursday': 'गुरुवार',
              'Friday': 'शुक्रवार',
              'Saturday': 'शनिवार'
            };
            return daysHindi[dayName] || '';
          }

          function getWeekdayRuler(dayName) {
            const rulers = {
              'Sunday': 'Sun ☀️',
              'Monday': 'Moon 🌙',
              'Tuesday': 'Mars 🔴',
              'Wednesday': 'Mercury',
              'Thursday': 'Jupiter 👑',
              'Friday': 'Venus 💫',
              'Saturday': 'Saturn ⭐'
            };
            return rulers[dayName] || '';
          }

          // Update lunar phase
          function updateLunarPhase() {
            const now = new Date();
            const phase = calculateMoonPhase(now);
            const moonEmojis = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'];
            const phaseNames = ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous', 'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];
            const phaseNamesHindi = ['अमावस्या', 'शुक्ल पक्ष', 'प्रथम चतुर्थी', 'शुक्ल पक्ष', 'पूर्णिमा', 'कृष्ण पक्ष', 'कृष्ण चतुर्थी', 'कृष्ण पक्ष'];
            
            const phaseIndex = Math.floor((phase / 29.53) * 8) % 8;
            
            document.getElementById('moonPhase').textContent = moonEmojis[phaseIndex];
            document.getElementById('moonName').textContent = phaseNames[phaseIndex] + ' (' + phaseNamesHindi[phaseIndex] + ')';
            document.getElementById('moonInfo').innerHTML = 
              '<strong>Illumination:</strong> ' + Math.round(phase / 29.53 * 100) + '%<br>' +
              '<strong>Age:</strong> ' + Math.floor(phase) + ' days<br>' +
              '<strong>Next Full Moon:</strong> ~' + Math.ceil(29.53 - phase) + ' days';
          }

          function calculateMoonPhase(date) {
            const known = new Date(2024, 0, 11); // Known new moon
            const diff = date - known;
            const phase = (diff / 86400000) % 29.53;
            return phase;
          }

          // Update zodiac signs
          function updateZodiacSigns() {
            const zodiacList = document.getElementById('zodiacList');
            zodiacList.innerHTML = '';
            
            rashis.forEach(rashi => {
              const li = document.createElement('li');
              li.className = 'zodiac-item';
              li.innerHTML = 
                '<div>' +
                  '<div class="zodiac-name">' + rashi.name + '</div>' +
                  '<div class="zodiac-dates">' + rashi.dates + '</div>' +
                  '<div class="zodiac-traits">Element: ' + rashi.element + ' | Ruler: ' + rashi.ruler + '</div>' +
                '</div>';
              zodiacList.appendChild(li);
            });
          }

          // Update festivals
          function updateFestivals() {
            const festivalList = document.getElementById('festivalList');
            festivalList.innerHTML = '';
            
            festivals.forEach(festival => {
              const li = document.createElement('li');
              li.className = 'festival-item';
              li.innerHTML = 
                '<span>' +
                  '<span class="festival-name">' + festival.name + '</span><br>' +
                  '<span style="font-size: 0.85em; color: var(--accent);">' + festival.hindi + '</span>' +
                '</span>' +
                '<span class="festival-date">' + festival.date + '</span>';
              festivalList.appendChild(li);
            });
          }

          // Update muhurts
          function updateMuhurts() {
            const muhurtList = document.getElementById('muhurtList');
            muhurtList.innerHTML = '';
            
            muhurts.forEach(muhurt => {
              const li = document.createElement('li');
              li.className = 'muhurt-item';
              li.innerHTML = 
                '<div>' +
                  '<div class="muhurt-name">' + muhurt.name + '</div>' +
                  '<div style="font-size: 0.85em; color: #666; margin-top: 5px;">' + muhurt.benefit + '</div>' +
                '</div>' +
                '<div class="muhurt-time">' + muhurt.time + '</div>';
              muhurtList.appendChild(li);
            });
          }

          // Calendar functions
          function generateCalendar() {
            const year = currentDate.getFullYear();
            const month = currentDate.getMonth();
            
            const firstDay = new Date(year, month, 1).getDay();
            const daysInMonth = new Date(year, month + 1, 0).getDate();
            const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
            
            document.getElementById('currentMonth').textContent = monthName;
            
            let html = '<tr><th>Sun</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th></tr><tr>';
            
            // Empty cells before first day
            for (let i = 0; i < firstDay; i++) {
              html += '<td class="empty"></td>';
            }
            
            // Days of month
            for (let i = 1; i <= daysInMonth; i++) {
              const isToday = i === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear();
              html += '<td class="' + (isToday ? 'today' : '') + '">' + i + '</td>';
              
              if ((firstDay + i) % 7 === 0) {
                html += '</tr><tr>';
              }
            }
            
            html += '</tr>';
            document.getElementById('calendarTable').innerHTML = html;
          }

          function previousMonth() {
            currentDate.setMonth(currentDate.getMonth() - 1);
            generateCalendar();
          }

          function nextMonth() {
            currentDate.setMonth(currentDate.getMonth() + 1);
            generateCalendar();
          }

          // Start the app
          init();
        ` }} />
      </body>
    </html>
  );
}
