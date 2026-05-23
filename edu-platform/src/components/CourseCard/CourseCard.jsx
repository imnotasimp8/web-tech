import { Link } from 'react-router-dom'

const CourseCard = ({ course }) => {
  if (!course) return null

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
    <Link 
      to={`/course/${course.id}`} 
      style={{ 
        display: 'block',
        background: 'white',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        textDecoration: 'none',
        color: 'inherit',
        transition: 'transform 0.2s'
      }}
    >
      <div style={{ 
        width: '100%', 
        height: '160px', 
        background: bgColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '40px'
      }}>
        
      </div>
      
      <div style={{ padding: '20px' }}>
        <span style={{ 
          display: 'inline-block',
          padding: '4px 10px',
          background: bgColor,
          color: '#1e293b',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: '600',
          marginBottom: '10px'
        }}>
          {course.category}
        </span>
        
        <h3 style={{ 
          fontSize: '16px', 
          fontWeight: '700', 
          marginBottom: '8px',
          color: '#1e293b'
        }}>
          {course.title}
        </h3>
        
        <p style={{ 
          fontSize: '14px', 
          color: '#64748b',
          marginBottom: '15px'
        }}>
          {course.author}
        </p>
        
        <div style={{ 
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: '15px',
          borderTop: '1px solid #e2e8f0'
        }}>
 
          <span style={{ fontSize: '13px', color: '#64748b' }}>
            {course.students} студентов
          </span>
        </div>
      </div>
    </Link>
  )
}

export default CourseCard