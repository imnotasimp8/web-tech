import { Routes, Route, Link } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Home from './pages/Home/Home'
import Catalog from './pages/Catalog/Catalog'
import CourseDetail from './pages/CourseDetail/CourseDetail'
import MyCourses from './pages/MyCourses/MyCourses'
import Auth from './pages/Auth/Auth'

function App() {
  const { user, logout, isAuthenticated } = useAuth()

  const handleLogout = () => {
    logout()
  }

  return (
    <div>
      <header className="header">
        <div className="logo">TOTC</div>
        <nav className="nav">
          <Link to="/" className="nav-link">Главная</Link>
          <Link to="/catalog" className="nav-link">Курсы</Link>
          {isAuthenticated ? (
            <>
              <Link to="/my-courses" className="nav-link">Мои курсы</Link>
              <button onClick={handleLogout} className="btn btn-outline">Выйти</button>
              <span className="nav-link">👤 {user.name}</span>
            </>
          ) : (
            <div className="auth-buttons">
              <Link to="/auth" className="btn btn-outline">Войти</Link>
              <Link to="/auth" className="btn btn-primary">Регистрация</Link>
            </div>
          )}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/course/:id" element={<CourseDetail />} />
        <Route path="/my-courses" element={<MyCourses />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>

      <footer className="footer">
        <p>© 2026 TOTC Platform. Все права защищены.</p>
      </footer>
    </div>
  )
}

export default App