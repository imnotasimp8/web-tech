import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiBook, FiMonitor, FiBriefcase, FiCamera, FiFilm, FiEdit, FiLayout } from 'react-icons/fi'
import CourseCard from '../../components/CourseCard/CourseCard'

const Home = () => {
  const [courses, setCourses] = useState([])
  const [books, setBooks] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    import('../../data/courses.json')
      .then(data => {
        const coursesArray = data.default || data
        setCourses(Array.isArray(coursesArray) ? coursesArray : [])
      })
      .catch(() => setCourses([]))
  }, [])

  useEffect(() => {
    fetch('https://openlibrary.org/search.json?subject=programming&limit=3')
      .then(res => res.json())
      .then(data => {
        const realBooks = data.docs.map(doc => ({
          title: doc.title,
          author_name: doc.author_name?.slice(0, 2) || ['Неизвестный автор'],
          first_publish_year: doc.first_publish_year || '—'
        }))
        setBooks(realBooks)
      })
  }, [])

  const categories = [
    { icon: <FiEdit />, title: 'Дизайн', desc: 'UI/UX, Графика', color: '#ddd6fe' },
    { icon: <FiMonitor />, title: 'Разработка', desc: 'Web, Mobile', color: '#bae6fd' },
    { icon: <FiBriefcase />, title: 'Бизнес', desc: 'Маркетинг', color: '#bbf7d0' },
    { icon: <FiLayout />, title: 'Маркетинг', desc: 'SEO, SMM', color: '#fed7aa' },
    { icon: <FiCamera />, title: 'Фотография', desc: 'Фото, Видео', color: '#fbcfe8' },
    { icon: <FiFilm />, title: 'Актёрское', desc: 'Театр, Кино', color: '#fef08a' },
  ]

  return (
    <div>
      <section style={{ background: '#14b8a6', color: 'white', padding: '80px 60px', marginBottom: '40px' }}>
        <div style={{ maxWidth: '600px' }}>
          <h1 style={{ fontSize: '42px', fontWeight: '700', marginBottom: '20px' }}>
            Учиться онлайн теперь гораздо проще
          </h1>
          <p style={{ fontSize: '16px', opacity: '0.9', marginBottom: '30px' }}>
            TOTC — платформа, которая научит вас интерактивно. Присоединяйтесь к тысячам студентов.
          </p>
          <button 
            onClick={() => navigate('/catalog')}
            style={{ background: 'white', color: '#14b8a6', padding: '14px 32px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer' }}
          >
            Начать бесплатно
          </button>
        </div>
      </section>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 60px' }}>
        
        <h2 style={{ fontSize: '28px', marginBottom: '30px' }}>Популярные категории</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '60px' }}>
          {categories.map((cat, idx) => (
            <div key={idx} onClick={() => navigate('/catalog')} style={{ background: 'white', padding: '30px', borderRadius: '12px', textAlign: 'center', cursor: 'pointer' }}>
              <div style={{ width: '60px', height: '60px', margin: '0 auto 15px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', background: cat.color }}>
                {cat.icon}
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>{cat.title}</h3>
              <p style={{ fontSize: '13px', color: '#64748b' }}>{cat.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: '28px', marginBottom: '30px' }}>Рекомендовано для вас</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px', marginBottom: '60px' }}>
          {courses.slice(0, 3).map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        <div style={{ marginBottom: '60px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '20px', color: '#1e293b' }}>
            Рекомендуемая литература
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {books.map((book, idx) => (
              <div key={idx} style={{ 
                background: 'white', 
                padding: '20px', 
                borderRadius: '12px', 
                border: '1px solid #e2e8f0',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
              }}>
                <div style={{ 
                  width: '100%', 
                  height: '120px', 
                  background: 'linear-gradient(135deg, #f0fdf4 0%, #ccfbf1 100%)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '40px',
                  marginBottom: '10px'
                }}>
                  
                </div>
                
                <h3 style={{ 
                  fontSize: '15px', 
                  fontWeight: '600', 
                  color: '#1e293b',
                  lineHeight: '1.4',
                  marginBottom: '5px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }} title={book.title}>
                  {book.title}
                </h3>
                
                <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
                  {Array.isArray(book.author_name) ? book.author_name.join(', ') : book.author_name}
                </p>
                
                <p style={{ fontSize: '13px', color: '#94a3b8', margin: 0 }}>
                   {book.first_publish_year}
                </p>
                
                <a 
                  href={`https://openlibrary.org/search?title=${encodeURIComponent(book.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ 
                    marginTop: 'auto',
                    paddingTop: '10px',
                    fontSize: '13px',
                    color: '#14b8a6',
                    textDecoration: 'none',
                    fontWeight: '500',
                    borderTop: '1px solid #f1f5f9'
                  }}
                >
                  Посмотреть в библиотеке 
                </a>
              </div>
            ))}
          </div>
          
          <p style={{ marginTop: '15px', fontSize: '12px', color: '#94a3b8', textAlign: 'center' }}>
            Данные предоставлены <a href="https://openlibrary.org" target="_blank" rel="noreferrer" style={{ color: '#14b8a6' }}>Open Library API</a>
          </p>
        </div>

      </div>
    </div>
  )
}

export default Home