import { Outlet, NavLink } from "react-router-dom";

function Layout() {
  return (
    <div>
      <header>
        <NavLink to="/">
          <h2>Social Feed</h2>
        </NavLink>
      </header>
      <main>
          <Outlet />
      </main>
    </div>
  );
}

export default Layout;
