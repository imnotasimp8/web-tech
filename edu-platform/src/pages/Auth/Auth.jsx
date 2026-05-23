import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Auth = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLogin, setIsLogin] = useState(true)
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  if (isAuthenticated) {
    navigate('/')
    return null
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email && password.length >= 4) {
      login(email)
      navigate('/')
    } else {
      alert('Введите email и пароль (минимум 4 символа)')
    }
  }

  return (
    <div className="auth-container">
      <h2>{isLogin ? 'С возвращением!' : 'Создать аккаунт'}</h2>
      <p>{isLogin ? 'Войдите, чтобы продолжить обучение' : 'Присоединяйтесь к тысячам студентов'}</p>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            placeholder="your@email.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Пароль</label>
          <input 
            type="password" 
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            minLength={4}
          />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px' }}>
          {isLogin ? 'Войти' : 'Зарегистрироваться'}
        </button>
      </form>

      <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px' }}>
        {isLogin ? 'Нет аккаунта? ' : 'Уже есть аккаунт? '}
        <button 
          onClick={() => setIsLogin(!isLogin)} 
          style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: '600', cursor: 'pointer' }}
        >
          {isLogin ? 'Зарегистрироваться' : 'Войти'}
        </button>
      </p>
    </div>
  )
}

export default Auth