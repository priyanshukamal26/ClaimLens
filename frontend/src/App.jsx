import { BrowserRouter, Routes, Route, NavLink, Navigate, Link } from 'react-router-dom'
import { LayoutDashboard, ShieldAlert, MessageSquareText, BookCheck, Sun } from 'lucide-react'
import ExecutiveOverview from './pages/ExecutiveOverview.jsx'
import ReviewQueue from './pages/ReviewQueue.jsx'
import AskClaimLens from './pages/AskClaimLens.jsx'
import DecisionLog from './pages/DecisionLog.jsx'
import MorningBrief from './pages/MorningBrief.jsx'

const NAV_ITEMS = [
  { path: '/app/overview', label: 'Executive Overview', icon: LayoutDashboard },
  { path: '/app/review', label: 'Review Queue', icon: ShieldAlert },
  { path: '/app/ask', label: 'Ask ClaimLens', icon: MessageSquareText },
  { path: '/app/decisions', label: 'Decision Log', icon: BookCheck },
  { path: '/app/brief', label: 'Morning Brief', icon: Sun },
]

function Sidebar() {
  return (
    <nav className="sidebar">
      <div style={{ padding: '0 24px', marginBottom: 40 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', cursor: 'pointer' }}>
          <img 
            src="/goodman_logo.png" 
            alt="ClaimLens Logo" 
            style={{ 
              height: 38, 
              width: 'auto', 
              borderRadius: 6, 
              background: '#ffffff',
              padding: '2px 8px',
              objectFit: 'contain'
            }} 
          />
        </Link>
      </div>
      {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <Icon size={18} />
          {label}
        </NavLink>
      ))}
      <div style={{ marginTop: 'auto', padding: '24px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', fontWeight: 400, lineHeight: 1.6 }}>
          Insights, never decisions.<br />
          Every flag requires human review.
        </div>
      </div>
    </nav>
  )
}

function AppLayout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100%' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '32px 40px', overflowY: 'auto', maxHeight: '100vh' }}>
        <Routes>
          <Route path="/" element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<ExecutiveOverview />} />
          <Route path="review" element={<ReviewQueue />} />
          <Route path="ask" element={<AskClaimLens />} />
          <Route path="decisions" element={<DecisionLog />} />
          <Route path="brief" element={<MorningBrief />} />
        </Routes>
      </main>
    </div>
  );
}

import LandingPage from './pages/LandingPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Authenticated Dashboard Routes */}
        <Route path="/app/*" element={<AppLayout />} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
