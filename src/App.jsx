import { NavLink, Route, Routes } from 'react-router-dom'
import './App.css'

const topics = [
  { path: '/', label: 'Dashboard', icon: '⌂' },
  { path: '/state', label: 'State', icon: '◎' },
  { path: '/props', label: 'Props', icon: '⇄' },
  { path: '/components', label: 'Components', icon: '▦' },
]

const topicDetails = {
  state: {
    eyebrow: 'React Basics',
    title: 'State',
    description: 'State stores data that can change over time and cause a component to re-render.',
    code: `import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  )
}`,
  },
  props: {
    eyebrow: 'React Basics',
    title: 'Props',
    description: 'Props pass data from a parent component to a child component.',
    code: `function Greeting({ name }) {
  return <h2>Hello, {name}!</h2>
}

function App() {
  return <Greeting name="React" />
}`,
  },
  components: {
    eyebrow: 'React Basics',
    title: 'Components',
    description: 'Components are reusable pieces of UI that can accept props and manage their own state.',
    code: `function WelcomeCard({ title }) {
  return (
    <section>
      <h2>{title}</h2>
      <p>Reusable component</p>
    </section>
  )
}`,
  },
}

function TopicPage({ topicKey }) {
  const topic = topicDetails[topicKey]

  return (
    <main className="content">
      <div className="page-header">
        <p className="eyebrow">{topic.eyebrow}</p>
        <h1>{topic.title}</h1>
      </div>

      <section className="topic-card">
        <h2>Overview</h2>
        <p>{topic.description}</p>
      </section>

      <section className="code-card">
        <div className="code-heading">
          <span>Example</span>
          <span className="code-dots" aria-hidden="true">● ● ●</span>
        </div>
        <pre><code>{topic.code}</code></pre>
      </section>
    </main>
  )
}

function Dashboard() {
  return (
    <main className="content">
      <div className="page-header">
        <p className="eyebrow">React Learning</p>
        <h1>Dashboard</h1>
        <p className="page-intro">Select a topic from the menu to explore React concepts.</p>
      </div>

      <section className="dashboard-grid" aria-label="React topics">
        {topics.slice(1).map((topic) => (
          <NavLink className="topic-card dashboard-card" to={topic.path} key={topic.path}>
            <span className="topic-icon">{topic.icon}</span>
            <h2>{topic.label}</h2>
            <p>Open lesson</p>
            <span className="card-arrow">→</span>
          </NavLink>
        ))}
      </section>
    </main>
  )
}

function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">R</span>
          <div>
            <strong>React Learn</strong>
            <span>Learning Lab</span>
          </div>
        </div>

        <nav className="menu" aria-label="Main navigation">
          <p className="menu-label">Topics</p>
          {topics.map((topic) => (
            <NavLink
              to={topic.path}
              end={topic.path === '/'}
              className={({ isActive }) => `menu-link${isActive ? ' active' : ''}`}
              key={topic.path}
            >
              <span className="menu-icon">{topic.icon}</span>
              <span>{topic.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/state" element={<TopicPage topicKey="state" />} />
        <Route path="/props" element={<TopicPage topicKey="props" />} />
        <Route path="/components" element={<TopicPage topicKey="components" />} />
        <Route path="*" element={<Dashboard />} />
      </Routes>
    </div>
  )
}

export default App
