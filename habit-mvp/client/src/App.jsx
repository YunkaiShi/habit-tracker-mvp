import './App.css'

const habits = [
  { name: 'Read 20 minutes', streak: 5, done: true },
  { name: 'Stretch 10 minutes', streak: 3, done: false },
  { name: 'No sugary drinks', streak: 9, done: true },
  { name: 'Walk 6k steps', streak: 2, done: false },
  { name: 'Sleep early', streak: 0, done: false },
]

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const buildGrid = (weeks = 18) => {
  const total = weeks * 7
  return Array.from({ length: total }, (_, i) => {
    const wave = Math.sin(i / 4) * 2 + 2
    const noise = (i * 7) % 5
    const level = Math.max(0, Math.min(4, Math.round((wave + noise) / 2)))
    return level
  })
}

const grid = buildGrid()

function App() {
  return (
    <div className="app">
      <header className="topbar">
        <div>
          <p className="eyebrow">Habit Tracker MVP</p>
          <h1>Night Shift — Daily Momentum</h1>
          <p className="subtitle">
            Build habits with small wins. Track your streaks and keep the chain alive.
          </p>
        </div>
        <div className="date-chip">Tue · 2026-03-31</div>
      </header>

      <main className="layout">
        <section className="card summary">
          <h2>Today at a glance</h2>
          <div className="summary-grid">
            <div>
              <p className="label">Completed</p>
              <p className="value">2 / 4</p>
            </div>
            <div>
              <p className="label">Best streak</p>
              <p className="value">9 days</p>
            </div>
            <div>
              <p className="label">Next milestone</p>
              <p className="value">7-day streak</p>
            </div>
          </div>
          <div className="progress">
            <div className="progress-bar" style={{ width: '50%' }}></div>
          </div>
          <p className="hint">Halfway there. One more check-in keeps the momentum.</p>
        </section>

        <section className="card checkin">
          <div className="card-head">
            <h2>Today's check-in</h2>
            <button className="ghost">Add habit</button>
          </div>
          <ul className="habit-list">
            {habits.map((habit) => (
              <li key={habit.name} className={habit.done ? 'done' : ''}>
                <div>
                  <p className="habit-name">{habit.name}</p>
                  <p className="habit-meta">Streak · {habit.streak} days</p>
                </div>
                <button className="toggle">{habit.done ? 'Done' : 'Mark'}</button>
              </li>
            ))}
          </ul>
        </section>

        <section className="card heatmap">
          <div className="card-head">
            <h2>Consistency map</h2>
            <div className="legend">
              <span>Less</span>
              <div className="legend-cells">
                {[0, 1, 2, 3, 4].map((level) => (
                  <span key={level} className={`cell level-${level}`}></span>
                ))}
              </div>
              <span>More</span>
            </div>
          </div>
          <div className="heatmap-grid">
            {grid.map((level, idx) => (
              <span key={idx} className={`cell level-${level}`} />
            ))}
          </div>
          <div className="days">
            {days.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
        </section>

        <section className="card insight">
          <h2>Daily AI feedback</h2>
          <p className="feedback">
            Great consistency today — you kept two streaks alive even on a busy day.
          </p>
          <p className="suggestion">
            Try setting a fixed time window for walking to make tomorrow easier.
          </p>
          <button className="primary">Generate today’s feedback</button>
        </section>
      </main>
    </div>
  )
}

export default App
