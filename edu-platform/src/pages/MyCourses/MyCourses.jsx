import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const MyCourses = () => {
  const [courses, setCourses] = useState([])
  const [progress, setProgress] = useState({})
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth')
      return
    }

    import('../../data/courses.json')
      .then(data => {
        const coursesArray = data.default || data
        const myCourseIds = JSON.parse(localStorage.getItem('edu_my_courses') || '[]')
        const myCoursesList = Array.isArray(coursesArray) ? coursesArray.filter(c => myCourseIds.includes(c.id)) : []
        setCourses(myCoursesList)
        
        const savedProgress = JSON.parse(localStorage.getItem('edu_progress') || '{}')
        setProgress(savedProgress)
      })
      .catch(() => setCourses([]))
  }, [isAuthenticated, navigate])

  const removeCourse = (id) => {
    const myCourseIds = JSON.parse(localStorage.getItem('edu_my_courses') || '[]')
    const updated = myCourseIds.filter(cid => cid !== id)
    localStorage.setItem('edu_my_courses', JSON.stringify(updated))
    setCourses(prev => prev.filter(c => c.id !== id))
  }

  if (!isAuthenticated) return null
  
  if (courses.length === 0) {
    return (
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '28px', marginBottom: '20px' }}>Мои курсы</h2>
        <p style={{ color: '#64748b', marginBottom: '30px' }}>Вы ещё не добавили ни одного курса</p>
        <button 
          onClick={() => navigate('/catalog')}
          style={{ background: '#14b8a6', color: 'white', padding: '14px 32px', borderRadius: '8px', border: 'none', cursor: 'pointer' }}
        >
          Перейти в каталог
        </button>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 60px' }}>
      <h2 style={{ fontSize: '28px', marginBottom: '30px' }}>Моё обучение</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px' }}>
        {courses.map(course => {
          const courseProgress = progress[course.id] || []
          const totalLessons = course.lessons?.length || 0
          const completedLessons = courseProgress.length
          const percent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0

          const colors = {
            'Development': '#bae6fd',
            'Design': '#ddd6fe',
            'Business': '#bbf7d0',
            'Marketing': '#fed7aa',
            'Photography': '#fbcfe8',
            'Acting': '#fef08a'
          }
          const bgColor = colors[course.category] || '#e2e8f0'

          return (
            <div key={course.id} style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', position: 'relative' }}>
              <button
                onClick={() => removeCourse(course.id)}
                style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  background: '#fee2e2',
                  color: '#dc2626',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  cursor: 'pointer',
                  fontSize: '18px'
                }}
              >
                ×
              </button>

              <div onClick={() => navigate(`/course/${course.id}`)} style={{ cursor: 'pointer' }}>
                <div style={{ width: '100%', height: '140px', background: bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px' }}>
                  📚
                </div>
                
                <div style={{ padding: '20px' }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '8px' }}>{course.title}</h3>
                  <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '15px' }}>{course.author}</p>

                  <div style={{ marginBottom: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '13px', color: '#64748b' }}>
                      <span>Прогресс</span>
                      <span>{percent}%</span>
                    </div>
                    <div style={{ height: '6px', background: '#e2e8f0', borderRadius: '3px' }}>
                      <div style={{ width: `${percent}%`, height: '100%', background: '#14b8a6', borderRadius: '3px' }}></div>
                    </div>
                  </div>

                  <p style={{ fontSize: '12px', color: '#64748b' }}>
                    {completedLessons} из {totalLessons} уроков
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default MyCourses