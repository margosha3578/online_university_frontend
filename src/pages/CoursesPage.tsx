import { useEffect, useState } from 'react';
import { api } from '../services/api';

type Course = {
  id: string;
  name: string;
  description: string;
};

const CoursesPage = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const response = await api.get<Course[]>('/courses');
        setCourses(response.data);
      } catch (err) {
        setError('Failed to load courses');
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="page">
      <h1>Courses</h1>
      {loading && <div className="card">Loading...</div>}
      {error && <div className="card error">{error}</div>}
      <div className="grid">
        {courses.map(course => (
          <div key={course.id} className="card">
            <h3>{course.name}</h3>
            <p>{course.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursesPage;


