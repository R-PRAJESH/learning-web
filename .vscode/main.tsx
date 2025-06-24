import React, { useState, useEffect, useRef } from 'react';

const sidebarItems = [
  { label: 'Project Tracker', icon: 'assignment', ariaLabel: 'Go to Project Tracker' },
  { label: 'Time Tracker', icon: 'access_time', ariaLabel: 'Go to Time Tracker' },
  { label: 'Community Circle', icon: 'groups', ariaLabel: 'Go to Community Circle' },
];

const enrolledCourses = [
  {
    title: 'Full Stack Web Development',
    description: 'Learn to build modern web apps with React, Node.js, and more.',
    thumbnail:
      'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/bc90125f-d42d-499e-a90e-acad31f4d0d1.png',
  },
  {
    title: 'Data Science Foundations',
    description: 'Discover data analysis, visualization, and machine learning essentials.',
    thumbnail:
      'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/510c577d-0fdb-4c30-85ff-27dba6e5740e.png',
  },
  {
    title: 'Time Management Mastery',
    description: 'Optimize your productivity by mastering techniques for effective time use.',
    thumbnail:
      'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/d61eb966-e2ee-4e05-9862-bb41593e2d2b.png',
  },
];

const availableCourses = [
  {
    title: 'Project Management Professional (PMP)',
    description: 'Prepare for PMP certification with comprehensive project management training.',
    thumbnail:
      'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/4fd048fd-f842-495b-bfef-2d0236ecc348.png',
  },
  {
    title: 'UI/UX Design Fundamentals',
    description: 'Experience hands-on design workflows and user experience principles.',
    thumbnail:
      'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/1d8ee17a-fb38-4347-ae95-c673fe902d0a.png',
  },
  {
    title: 'Effective Communication Skills',
    description: 'Improve your interpersonal and professional communication skills.',
    thumbnail:
      'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/e6706ce7-3909-48c5-86e9-c1ead12ad01b.png',
  },
];

const searchOptions = [
  'All Courses',
  'Time Tracker',
  'Learning Hub',
  'Community Circle',
];

function useOutsideClick(ref: React.RefObject<any>, handler: () => void) {
  useEffect(() => {
    const listener = (event: MouseEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) {
        return;
      }
      handler();
    };
    document.addEventListener('mousedown', listener);
    return () => {
      document.removeEventListener('mousedown', listener);
    };
  }, [ref, handler]);
}

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchSelected, setSearchSelected] = useState('Search courses');

  const profileMenuRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useOutsideClick(profileMenuRef, () => setProfileMenuOpen(false));
  useOutsideClick(notifRef, () => setNotifOpen(false));
  useOutsideClick(searchRef, () => setSearchOpen(false));

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    document.body.dataset.theme = theme;
    if (theme === 'dark') {
      document.body.classList.add('dark');
      document.body.classList.remove('light');
    } else {
      document.body.classList.add('light');
      document.body.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <>
      <style>{`
        /* Reset & Base */
        * {
          box-sizing: border-box;
        }
        body {
          margin: 0;
          font-family: 'Inter', sans-serif;
          background-color: var(--bg);
          color: var(--fg);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          transition: background-color 0.35s ease, color 0.35s ease;
        }
        :root {
          --clr-primary-dark: #06b6d4;
          --clr-primary-light: #8b5cf6;
          --clr-bg-light: #f9fafb;
          --clr-fg-light: #1f2937;
          --clr-bg-dark: #121212;
          --clr-fg-dark: #e0e0e0;
          --clr-card-bg-light: #ffffff;
          --clr-card-bg-dark: #1e1e1e;
          --clr-shadow-light: rgba(0,0,0,0.1);
          --clr-shadow-dark: rgba(0,0,0,0.6);
          --clr-btn-bg-light: var(--clr-primary-light);
          --clr-btn-bg-dark: #3b82f6;
        }
        body.light {
          --bg: var(--clr-bg-light);
          --fg: var(--clr-fg-light);
          --card-bg: var(--clr-card-bg-light);
          --shadow: var(--clr-shadow-light);
          --btn-bg: var(--clr-btn-bg-light);
          --btn-hover-bg: #7c3aed;
        }
        body.dark {
          --bg: var(--clr-bg-dark);
          --fg: var(--clr-fg-dark);
          --card-bg: var(--clr-card-bg-dark);
          --shadow: var(--clr-shadow-dark);
          --btn-bg: var(--clr-btn-bg-dark);
          --btn-hover-bg: #2563eb;
        }
        .app-wrapper {
          display: flex;
          flex: 1 1 auto;
          min-height: 0;
        }
        aside.sidebar {
          width: 280px;
          background: var(--card-bg);
          box-shadow: 2px 0 8px var(--shadow);
          padding: 24px 16px;
          display: flex;
          flex-direction: column;
          gap: 32px;
          min-height: calc(100vh - 60px);
        }
        .sidebar h2 {
          margin: 0;
          font-weight: 800;
          font-size: 1.3rem;
          letter-spacing: 0.05em;
          color: var(--clr-primary-dark);
          user-select: none;
        }
        nav.sidebar-menu {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        nav.sidebar-menu a {
          text-decoration: none;
          color: var(--fg);
          font-weight: 600;
          font-size: 1rem;
          padding: 10px 14px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 12px;
          transition: background-color 0.25s ease, color 0.25s ease;
        }
        nav.sidebar-menu a:hover,
        nav.sidebar-menu a:focus {
          background: linear-gradient(135deg, var(--clr-primary-light), var(--clr-primary-dark));
          color: #fff;
          outline: none;
        }
        nav.sidebar-menu a .material-icons {
          font-size: 20px;
        }
        main.content-area {
          flex: 1 1 auto;
          display: flex;
          flex-direction: column;
          padding: 24px 32px;
          overflow-y: auto;
          min-height: 0;
        }
        header.app-header {
          height: 60px;
          background: var(--card-bg);
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 24px;
          box-shadow: 0 2px 6px var(--shadow);
          position: sticky;
          top: 0;
          z-index: 50;
        }
        .app-header .brand {
          font-weight: 900;
          font-size: 1.4rem;
          background: linear-gradient(135deg, var(--clr-primary-light), var(--clr-primary-dark));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          user-select: none;
        }
        .header-right {
          display: flex;
          align-items: center;
          gap: 16px;
          position: relative;
        }
        .search-dropdown {
          position: relative;
        }
        .search-button {
          background: var(--card-bg);
          border: 1.5px solid var(--clr-primary-dark);
          border-radius: 12px;
          padding: 8px 12px;
          cursor: pointer;
          color: var(--clr-primary-dark);
          font-size: 1rem;
          width: 180px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .search-button:hover,
        .search-button:focus {
          background: var(--clr-primary-dark);
          color: #fff;
          outline: none;
        }
        .search-options {
          position: absolute;
          top: 100%;
          left: 0;
          background: var(--card-bg);
          box-shadow: 0 4px 10px var(--shadow);
          border-radius: 12px;
          margin-top: 8px;
          width: 180px;
          max-height: 200px;
          overflow-y: auto;
          z-index: 100;
          display: none;
        }
        .search-options.show {
          display: block;
        }
        .search-options button {
          background: transparent;
          border: none;
          text-align: left;
          width: 100%;
          padding: 10px 16px;
          font-size: 1rem;
          cursor: pointer;
          color: var(--fg);
        }
        .search-options button:hover,
        .search-options button:focus {
          background: var(--clr-primary-light);
          color: #fff;
          outline: none;
        }
        .notification-wrapper {
          position: relative;
        }
        .notification-btn {
          background: var(--card-bg);
          border: none;
          cursor: pointer;
          position: relative;
          color: var(--clr-primary-dark);
          font-size: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
          border-radius: 50%;
          transition: background-color 0.3s ease;
        }
        .notification-btn:hover,
        .notification-btn:focus {
          background: var(--clr-primary-dark);
          color: #fff;
          outline: none;
        }
        .notification-badge {
          position: absolute;
          top: 4px;
          right: 4px;
          background: #ef4444;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 2px solid var(--card-bg);
        }
        .notification-popup {
          position: absolute;
          top: 130%;
          right: 0;
          width: 300px;
          max-height: 300px;
          background: var(--card-bg);
          box-shadow: 0 4px 16px var(--shadow);
          border-radius: 12px;
          overflow-y: auto;
          font-size: 0.9rem;
          z-index: 105;
          user-select: none;
        }
        .notification-popup header {
          font-weight: 700;
          padding: 16px;
          border-bottom: 1px solid var(--shadow);
          user-select: none;
        }
        .notification-popup ul {
          list-style: none;
          margin: 0;
          padding: 8px 0;
        }
        .notification-popup li {
          padding: 10px 16px;
          border-bottom: 1px solid var(--shadow);
          cursor: pointer;
          transition: background-color 0.25s ease;
        }
        .notification-popup li:hover,
        .notification-popup li:focus {
          background: var(--clr-primary-light);
          color: #fff;
          outline: none;
        }
        .notification-popup li:last-child {
          border-bottom: none;
        }
        .profile-wrapper {
          position: relative;
        }
        .profile-btn {
          background: var(--card-bg);
          border: none;
          cursor: pointer;
          border-radius: 50%;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--clr-primary-dark);
          font-size: 28px;
          transition: background-color 0.3s ease;
        }
        .profile-btn:hover,
        .profile-btn:focus {
          background: var(--clr-primary-dark);
          color: #fff;
          outline: none;
        }
        .profile-popup {
          position: absolute;
          top: 130%;
          right: 0;
          width: 260px;
          background: var(--card-bg);
          border-radius: 12px;
          box-shadow: 0 4px 16px var(--shadow);
          padding: 24px 20px;
          font-size: 0.95rem;
          user-select: none;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.25s ease;
        }
        .profile-popup.visible {
          opacity: 1;
          pointer-events: auto;
        }
        .profile-popup h3 {
          margin: 0 0 8px;
          font-weight: 700;
          color: var(--clr-primary-dark);
        }
        .profile-popup p {
          margin: 0 0 20px;
          color: var(--fg);
        }
        .profile-popup button {
          cursor: pointer;
          width: 100%;
          background: var(--btn-bg);
          border: none;
          border-radius: 12px;
          padding: 10px 12px;
          font-weight: 700;
          color: white;
          transition: background-color 0.3s ease;
        }
        .profile-popup button:hover,
        .profile-popup button:focus {
          background: var(--btn-hover-bg);
          outline: none;
        }
        .courses-wrapper {
          display: flex;
          gap: 32px;
          flex-wrap: wrap;
          justify-content: space-between;
        }
        section.courses-section {
          background: var(--card-bg);
          flex: 1 1 48%;
          min-width: 280px;
          border-radius: 20px;
          padding: 24px 32px;
          box-shadow: 0 6px 12px var(--shadow);
          display: flex;
          flex-direction: column;
        }
        section.courses-section h2 {
          margin-top: 0;
          font-size: 1.6rem;
          font-weight: 900;
          color: var(--clr-primary-dark);
          margin-bottom: 24px;
          user-select: none;
        }
        section.courses-section ul {
          list-style: none;
          margin: 0;
          padding: 0;
          flex: 1 1 auto;
          overflow-y: auto;
        }
        .course-card {
          background: var(--card-bg);
          border-radius: 16px;
          padding: 16px 20px;
          margin-bottom: 20px;
          box-shadow: 0 4px 10px var(--shadow);
          display: flex;
          gap: 16px;
          align-items: center;
          transition: background-color 0.3s ease, color 0.3s ease;
        }
        body.dark .course-card {
          background: #292929;
        }
        .course-thumbnail {
          width: 80px;
          height: 60px;
          border-radius: 12px;
          object-fit: cover;
          flex-shrink: 0;
          background: #ccc;
        }
        .course-content {
          flex: 1 1 auto;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .course-title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--clr-primary-light);
        }
        body.dark .course-title {
          color: #7dd3fc;
        }
        .course-description {
          font-size: 0.95rem;
          color: var(--fg);
          line-height: 1.35;
        }
        body.dark .course-description {
          color: #d1d5db;
        }
        .enroll-btn {
          align-self: flex-start;
          background: var(--btn-bg);
          border: none;
          padding: 10px 20px;
          border-radius: 14px;
          color: #fff;
          font-weight: 700;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }
        .enroll-btn:hover,
        .enroll-btn:focus {
          background: var(--btn-hover-bg);
          outline: none;
        }
        body.dark .enroll-btn {
          background: #2563eb;
        }
        body.dark .enroll-btn:hover,
        body.dark .enroll-btn:focus {
          background: #1d4ed8;
        }
        .about-section {
          background: white;
          border-radius: 24px;
          padding: 24px 32px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.12);
          max-width: 900px;
          margin-bottom: 32px;
          font-size: 1.05rem;
          line-height: 1.5;
          color: #1f2937;
          user-select: none;
          transition: all 0.3s ease;
        }
        body.dark .about-section {
          background: var(--card-bg);
          box-shadow: 0 6px 15px var(--shadow);
          color: var(--fg);
        }
        .about-header {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          font-weight: 800;
          font-size: 1.4rem;
          color: var(--clr-primary-dark);
          user-select: none;
        }
        body.dark .about-header {
          color: var(--clr-primary-light);
        }
        .about-content {
          margin-top: 16px;
        }
        .project-tracker-title {
          font-weight: 900;
          font-size: 2.1rem;
          color: var(--clr-primary-dark);
          margin: 0 0 24px;
          user-select: none;
          max-width: 900px;
        }
        @media (max-width: 1024px) {
          aside.sidebar {
            width: 240px;
            padding: 20px 12px;
            min-height: auto;
          }
          main.content-area {
            padding: 20px 24px;
          }
        }
        @media (max-width: 768px) {
          .app-wrapper {
            flex-direction: column;
          }
          aside.sidebar {
            width: 100%;
            min-height: auto;
            box-shadow: none;
            flex-direction: row;
            overflow-x: auto;
            padding: 12px 6px;
            gap: 16px;
          }
          nav.sidebar-menu {
            flex-direction: row;
            gap: 16px;
            flex-wrap: nowrap;
            white-space: nowrap;
          }
          nav.sidebar-menu a {
            padding: 8px 12px;
            font-size: 0.95rem;
            border-radius: 10px;
            flex-shrink: 0;
          }
          main.content-area {
            padding: 16px 16px 32px;
            overflow-y: visible;
          }
          .courses-wrapper {
            flex-direction: column;
            gap: 24px;
          }
          section.courses-section {
            flex-basis: 100%;
            padding: 20px 24px;
          }
          .about-section {
            max-width: 100%;
            margin-bottom: 24px;
            padding: 20px;
          }
          .project-tracker-title {
            font-size: 1.8rem;
            margin-bottom: 16px;
          }
        }
        a:focus-visible, button:focus-visible {
          outline: 3px solid var(--clr-primary-light);
          outline-offset: 3px;
        }
      `}</style>
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap"
        rel="stylesheet"
      />
      <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet" />

      <header className="app-header" role="banner">
        <div className="brand" aria-label="Maestrominds platform name">
          Maestrominds
        </div>
        <div className="header-right" role="navigation" aria-label="User controls">
          <div className="search-dropdown" ref={searchRef}>
            <button
              className="search-button"
              aria-haspopup="listbox"
              aria-expanded={searchOpen}
              id="searchBtn"
              aria-controls="searchOptions"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              {searchSelected}
              <span className="material-icons" aria-hidden="true">
                expand_more
              </span>
            </button>
            <div
              className={`search-options ${searchOpen ? 'show' : ''}`}
              role="listbox"
              id="searchOptions"
              tabIndex={-1}
              aria-labelledby="searchBtn"
              aria-hidden={!searchOpen}
            >
              {searchOptions.map((option) => (
                <button
                  key={option}
                  role="option"
                  onClick={() => {
                    setSearchSelected(option);
                    setSearchOpen(false);
                  }}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          <div className="notification-wrapper" ref={notifRef}>
            <button
              className="notification-btn"
              aria-label="Notifications"
              id="notifBtn"
              aria-haspopup="dialog"
              aria-expanded={notifOpen}
              aria-controls="notifPopup"
              onClick={() => setNotifOpen(!notifOpen)}
            >
              <span className="material-icons">notifications</span>
              <span className="notification-badge" aria-hidden="true"></span>
            </button>
            {notifOpen && (
              <section
                className="notification-popup"
                role="dialog"
                aria-modal="false"
                id="notifPopup"
                aria-labelledby="notifHeading"
                tabIndex={-1}
              >
                <header id="notifHeading">Notifications</header>
                <ul>
                  <li tabIndex={0}>New course "Advanced AI" available</li>
                  <li tabIndex={0}>Project Tracker update released</li>
                  <li tabIndex={0}>Community Circle live event tomorrow</li>
                  <li tabIndex={0}>Time Tracker system maintenance at 8pm</li>
                </ul>
              </section>
            )}
          </div>
          <div className="profile-wrapper" ref={profileMenuRef}>
            <button
              className="profile-btn"
              aria-label="User profile menu"
              id="profileBtn"
              aria-haspopup="menu"
              aria-expanded={profileMenuOpen}
              aria-controls="profileMenu"
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              onMouseEnter={() => setProfileMenuOpen(true)}
              onFocus={() => setProfileMenuOpen(true)}
              onMouseLeave={() => setProfileMenuOpen(false)}
            >
              <span className="material-icons">account_circle</span>
            </button>
            {profileMenuOpen && (
              <menu
                className="profile-popup visible"
                role="menu"
                id="profileMenu"
                aria-labelledby="profileBtn"
                tabIndex={-1}
              >
                <h3 id="profileName">Jane Doe</h3>
                <p>jane.doe@email.com</p>
                <button
                  role="menuitem"
                  id="logoutBtn"
                  onClick={() => alert('Logging out...')}
                >
                  Logout
                </button>
              </menu>
            )}
          </div>
          <button
            id="themeToggleBtn"
            aria-label="Toggle dark and light mode"
            title="Toggle dark mode"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--clr-primary-dark)', fontSize: 28 }}
            onClick={toggleTheme}
          >
            <span className="material-icons" id="themeIcon">
              {theme === 'light' ? 'dark_mode' : 'light_mode'}
            </span>
          </button>
        </div>
      </header>
      <div className="app-wrapper">
        <aside className="sidebar" role="complementary" aria-label="Sidebar navigation">
          <h2>Menu</h2>
          <nav className="sidebar-menu" role="navigation" aria-label="Main navigation">
            {sidebarItems.map(({ label, icon, ariaLabel }) => (
              <a key={label} href="#" tabIndex={0} aria-label={ariaLabel}>
                <span className="material-icons" aria-hidden="true">{icon}</span> {label}
              </a>
            ))}
          </nav>
        </aside>
        <main className="content-area" role="main" tabIndex={0}>
          <h1 className="project-tracker-title">Learning Hub</h1>

          <section className="about-section" aria-label="About Learning Hub section">
            <header
              className="about-header"
              id="aboutHeader"
              role="heading"
              aria-level={2}
              aria-expanded={true}
              tabIndex={0}
            >
              About Learning Hub
            </header>
            <div className="about-content" id="aboutContent">
              <p>
                The Learning Hub is your gateway to comprehensive educational resources, interactive courses,
                and collaborative learning environments at Maestrominds.
              </p>
              <p>
                Explore a wide range of subjects, track your progress, and connect with experts in the community to elevate
                your knowledge and skills.
              </p>
              <p>
                Our curated courses and tools empower learners to achieve their goals with flexible, engaging, and up-to-date
                content tailored to your journey.
              </p>
            </div>
          </section>

          <div className="courses-wrapper">
            <section className="courses-section enrolled-courses" aria-label="Enrolled courses">
              <h2>Enrolled Courses</h2>
              <ul>
                {enrolledCourses.map(({ title, description, thumbnail }) => (
                  <li className="course-card" tabIndex={0} key={title}>
                    <img className="course-thumbnail" src={thumbnail} alt={`Thumbnail for the ${title} course`} />
                    <div className="course-content">
                      <div className="course-title">{title}</div>
                      <div className="course-description">{description}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
            <section className="courses-section available-courses" aria-label="Available courses">
              <h2>Available Courses</h2>
              <ul>
                {availableCourses.map(({ title, description, thumbnail }) => (
                  <li className="course-card" tabIndex={0} key={title}>
                    <img className="course-thumbnail" src={thumbnail} alt={`Thumbnail for the ${title} course`} />
                    <div className="course-content">
                      <div className="course-title">{title}</div>
                      <div className="course-description">{description}</div>
                      <button className="enroll-btn" aria-label={`Enroll in ${title} course`}>Enroll</button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </main>
      </div>
    </>
  );
};

export default App;


