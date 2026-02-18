import { Link, Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="app-container">
      <header>
        <nav>
          <Link to="/">Главная</Link>
          <Link to="/about">О нас</Link>
          <Link to="/posts">Посты</Link>
        </nav>
      </header>

      <main style={{ padding: "20px", minHeight: "80vh" }}>
        <Outlet />
      </main>

      <footer>
        <p>© 2025 Блог Проект</p>
      </footer>
    </div>
  );
};

export default Layout;
