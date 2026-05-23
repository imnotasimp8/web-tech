import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { FiUser, FiLogOut, FiBook } from 'react-icons/fi'

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header style={{ background: 'white', borderBottom: '1px solid #e5e7eb', padding: '15px 0' }}>
      <div className="container flex" style={{ justifyContent: 'space-between' }}>
        <Link to="/" style={{ fontSize: '20px', fontWeight: '700', color: '#4f46e5' }}>🎓 EduFlow</Link>
        <nav className="flex">
          <Link to="/catalog" className="btn btn-outline">Каталог</Link>
          {isAuthenticated ? (
            <>
              <Link to="/my-courses" className="btn">Мои курсы</Link>
              <button onClick={handleLogout} className="btn btn-outline" style={{ marginLeft: '10px' }}>
                <FiLogOut /> Выйти
              </button>
              <span className="flex" style={{ marginLeft: '15px', fontWeight: '500' }}><FiUser /> {user.name}</span>
            </>
          ) : (
            <Link to="/auth" className="btn" style={{ marginLeft: '10px' }}>Войти</Link>
          )}
        </nav>
      </div>
    </header>
  )
}
export default Header