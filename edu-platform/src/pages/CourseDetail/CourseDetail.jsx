import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FiClock, FiCheck, FiArrowLeft, FiPlay } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'

const CourseDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [course, setCourse] = useState(null)
  const [completed, setCompleted] = useState(() => {
    try { return JSON.parse(localStorage.getItem('edu_progress') || '{}') }
    catch { return {} }
  })
  const [isEnrolled, setIsEnrolled] = useState(false)
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    import('../../data/courses.json')
      .then(data => {
        const coursesArray = data.default || data
        setCourse(Array.isArray(coursesArray) ? coursesArray.find(c => c.id === Number(id)) : null)
      })
      .catch(() => setCourse(null))
  }, [id])

  useEffect(() => {
    const myCourses = JSON.parse(localStorage.getItem('edu_my_courses') || '[]')
    setIsEnrolled(myCourses.includes(Number(id)))
  }, [id])

  const enrollCourse = () => {
    if (!isAuthenticated) {
      alert('Войдите, чтобы начать обучение')
      navigate('/auth')
      return
    }
    const myCourses = JSON.parse(localStorage.getItem('edu_my_courses') || '[]')
    if (!myCourses.includes(Number(id))) {
      myCourses.push(Number(id))
      localStorage.setItem('edu_my_courses', JSON.stringify(myCourses))
    }
    setIsEnrolled(true)
  }

  const toggleLesson = (lessonId) => {
    if (!isAuthenticated) {
      alert('Войдите, чтобы отмечать уроки')
      return
    }
    if (!isEnrolled) {
      alert('Сначала начните обучение на курсе')
      return
    }
    setCompleted(prev => {
      const courseProgress = prev[id] || []
      const updated = courseProgress.includes(lessonId)
        ? courseProgress.filter(l => l !== lessonId)
        : [...courseProgress, lessonId]
      const newProgress = { ...prev, [id]: updated }
      localStorage.setItem('edu_progress', JSON.stringify(newProgress))
      return newProgress
    })
  }

  if (!course) {
    return (
      <div style={{ padding: '60px', textAlign: 'center', color: '#64748b' }}>
        <p>Загрузка...</p>
      </div>
    )
  }

  const progress = course.lessons?.length > 0
    ? Math.round((completed[id]?.length || 0) / course.lessons.length * 100)
    : 0

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 20px',
          background: 'white',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          color: '#64748b',
          cursor: 'pointer',
          marginBottom: '30px',
          fontSize: '14px'
        }}
      >
        <FiArrowLeft /> Назад
      </button>

      <div style={{ marginBottom: '30px' }}>
        <span style={{
          display: 'inline-block',
          padding: '6px 14px',
          background: '#f0fdf4',
          color: '#14b8a6',
          borderRadius: '20px',
          fontSize: '13px',
          fontWeight: '600',
          marginBottom: '15px'
        }}>
          {course.category}
        </span>
        <h1 style={{
          fontSize: '36px',
          fontWeight: '700',
          color: '#1e293b',
          marginBottom: '15px',
          lineHeight: '1.2'
        }}>
          {course.title}
        </h1>
        <p style={{ fontSize: '16px', color: '#64748b', marginBottom: '10px' }}>
          Автор: <strong>{course.author}</strong>
        </p>
        <p style={{ fontSize: '16px', color: '#64748b' }}>
          {course.students} студентов
        </p>
      </div>

      <div style={{
        background: 'white',
        padding: '25px',
        borderRadius: '12px',
        marginBottom: '30px',
        border: '1px solid #e2e8f0'
      }}>
        <p style={{ fontSize: '16px', lineHeight: '1.6', color: '#475569' }}>
          {course.description}
        </p>
      </div>

      {isEnrolled && (
        <div style={{
          background: 'white',
          padding: '25px',
          borderRadius: '12px',
          marginBottom: '30px',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontWeight: '600', color: '#1e293b' }}>Прогресс</span>
            <span style={{ fontWeight: '700', color: '#14b8a6' }}>{progress}%</span>
          </div>
          <div style={{
            height: '8px',
            background: '#e2e8f0',
            borderRadius: '4px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
              width: `${progress}%`,
              borderRadius: '4px',
              transition: 'width 0.3s'
            }}></div>
          </div>
        </div>
      )}

      <button
        onClick={enrollCourse}
        disabled={isEnrolled}
        style={{
          width: '100%',
          padding: '16px',
          background: isEnrolled ? '#e2e8f0' : 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
          color: isEnrolled ? '#64748b' : 'white',
          border: 'none',
          borderRadius: '12px',
          fontSize: '16px',
          fontWeight: '600',
          cursor: isEnrolled ? 'default' : 'pointer',
          marginBottom: '30px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          transition: 'transform 0.2s, box-shadow 0.2s'
        }}
      >
        <FiPlay /> {isEnrolled ? 'Вы записаны на курс' : 'Начать обучение'}
      </button>

      {isEnrolled && (
        <>
          <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '20px', color: '#1e293b' }}>
            Программа курса
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {course.lessons?.map((lesson, index) => {
              const isCompleted = completed[id]?.includes(lesson.id)
              return (
                <div
                  key={lesson.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '20px',
                    background: isCompleted ? '#f0fdf4' : 'white',
                    border: isCompleted ? '2px solid #14b8a6' : '1px solid #e2e8f0',
                    borderRadius: '12px',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flex: 1 }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: isCompleted ? '#14b8a6' : '#e2e8f0',
                      color: isCompleted ? 'white' : '#64748b',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: '600',
                      fontSize: '14px'
                    }}>
                      {isCompleted ? <FiCheck size={18} /> : index + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#1e293b',
                        marginBottom: '4px'
                      }}>
                        {lesson.title}
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '14px' }}>
                        <FiClock size={14} />
                        <span>{lesson.duration}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleLesson(lesson.id)}
                    style={{
                      padding: '10px 20px',
                      background: isCompleted ? '#14b8a6' : 'white',
                      color: isCompleted ? 'white' : '#14b8a6',
                      border: `2px solid ${isCompleted ? '#14b8a6' : '#e2e8f0'}`,
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    {isCompleted ? 'Выполнено' : 'Отметить'}
                  </button>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}

export default CourseDetail