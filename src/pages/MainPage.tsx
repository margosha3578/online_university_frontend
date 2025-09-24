import { useEffect, useState } from 'react';
import { api } from '../services/api';

type NewsItem = {
  id: string;
  title: string;
  summary: string;
  publishedAt: string;
};

const MainPage = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await api.get<NewsItem[]>('/news');
        setNews(response.data);
      } catch (err) {
        setError('Failed to load news');
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="page">
      <h1>News & Updates</h1>
      {loading && <div className="card">Loading...</div>}
      {error && <div className="card error">{error}</div>}
      <div className="grid">
        {news.map(item => (
          <div key={item.id} className="card">
            <h3>{item.title}</h3>
            <p className="muted">{new Date(item.publishedAt).toLocaleString()}</p>
            <p>{item.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MainPage;


