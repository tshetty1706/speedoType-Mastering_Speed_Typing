import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import FirstLoginModal from './components/FirstLoginModal'
import Home from './pages/Home'
import Tracks from './pages/Tracks'
import TypingTest from './pages/TypingTest'
import Stats from './pages/Stats'
import Garage from './pages/Garage'
import About from './pages/About'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'

const HIDE_NAVBAR_ROUTES = ['/signin', '/signup', '/test']

function AppShell() {
  const { pathname } = useLocation()
  const showNavbar = !HIDE_NAVBAR_ROUTES.includes(pathname)

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-200">
      {showNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tracks" element={<Tracks />} />
        <Route path="/test" element={<TypingTest />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="/garage" element={<Garage />} />
        <Route path="/about" element={<About />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
      <FirstLoginModal />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
