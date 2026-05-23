import { useState, useEffect, useMemo } from 'react'
import CourseCard from '../../components/CourseCard/CourseCard'

const Catalog = () => {
  const [courses, setCourses] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')

  useEffect(() => {
    import('../../data/courses.json')
      .then(data => {
        const coursesArray = data.default || data
        setCourses(Array.isArray(coursesArray) ? coursesArray : [])
      })
      .catch(() => setCourses([]))
  }, [])

  const filtered = useMemo(() => {
    return courses.filter(c => {
      const matchesSearch = c.title?.toLowerCase().includes(search.toLowerCase()) ||
                            c.author?.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = category === 'all' || c.category === category
      return matchesSearch && matchesCategory
    })
  }, [courses, search, category])

  const categories = ['all', ...new Set(courses.map(c => c.category).filter(Boolean))]

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 60px' }}>
      <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '30px' }}>Каталог курсов</h2>
      
      <div style={{ display: 'flex', gap: '15px', marginBottom: '40px' }}>
        <input
          type="text"
          placeholder="Поиск по названию или автору..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, padding: '12px 20px', borderRadius: '30px', border: '1px solid #e2e8f0' }}
        />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={{ minWidth: '160px', padding: '12px 20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat === 'all' ? 'Все категории' : cat}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px' }}>
          <p style={{ fontSize: '18px' }}>Ничего не найдено</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px' }}>
          {filtered.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Catalog