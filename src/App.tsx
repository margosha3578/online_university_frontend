import { Route, Routes, NavLink } from 'react-router-dom';
import MainPage from './pages/MainPage';
import CoursesPage from './pages/CoursesPage';
import StatisticsPage from './pages/StatisticsPage';
import ChatPage from './pages/ChatPage';

const App = () => {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">Online University</div>
        <nav className="menu">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'menu-item active' : 'menu-item'}>
            Main Page
          </NavLink>
          <NavLink to="/courses" className={({ isActive }) => isActive ? 'menu-item active' : 'menu-item'}>
            Courses
          </NavLink>
          <NavLink to="/statistics" className={({ isActive }) => isActive ? 'menu-item active' : 'menu-item'}>
            Statistics
          </NavLink>
          <NavLink to="/chat" className={({ isActive }) => isActive ? 'menu-item active' : 'menu-item'}>
            Chat
          </NavLink>
        </nav>
      </aside>
      <main className="content">
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/statistics" element={<StatisticsPage />} />
          <Route path="/chat" element={<ChatPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;


