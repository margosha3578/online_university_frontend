import { useEffect, useState } from 'react';
import { api } from '../services/api';

type Stats = {
  totalStudents: number;
  totalCourses: number;
  activeNow: number;
};

const StatisticsPage = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const response = await api.get<Stats>('/statistics');
        setStats(response.data);
      } catch (err) {
        setError('Failed to load statistics');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="page">
      <h1>Statistics</h1>
      {loading && <div className="card">Loading...</div>}
      {error && <div className="card error">{error}</div>}
      {stats && (
        <div className="stats">
          <div className="stat"><span className="stat-number">{stats.totalStudents}</span><span className="stat-label">Students</span></div>
          <div className="stat"><span className="stat-number">{stats.totalCourses}</span><span className="stat-label">Courses</span></div>
          <div className="stat"><span className="stat-number">{stats.activeNow}</span><span className="stat-label">Active now</span></div>
        </div>
      )}
    </div>
  );
};

export default StatisticsPage;


