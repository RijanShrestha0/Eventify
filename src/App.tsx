import './App.css'
import { useAuth } from './hooks/useAuth';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Explore from './pages/Explore';
import EventDetails from './pages/EventDetails';
import CreateEvent from './pages/CreateEvent';
import Profile from './pages/Profile';
import Sidebar from './components/Sidebar/Sidebar';
import Header from './components/Header/Header';


function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="loading-container">
        Loading Eventify...
      </div>
    )
  }
  return (
    <>
      <BrowserRouter>
        <div className="app-container">
          {user && <Sidebar user={user} />}

          <main className="main-content">
            {user && <Header user={user} />}

            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Landing />} />
                <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/" />} />
                <Route path="/explore" element={user ? <Explore user={user} /> : <Navigate to="/" />} />
                <Route path="/event/:id" element={user ? <EventDetails user={user} /> : <Navigate to="/" />} />
                <Route path="/create" element={user ? <CreateEvent user={user} /> : <Navigate to="/" />} />
                <Route path="/profile" element={user ? <Profile user={user} /> : <Navigate to="/" />} />
              </Routes>
            </AnimatePresence>
          </main>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
