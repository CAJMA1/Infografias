//src/layout/Layout.jsx
import { Outlet, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { ToggleTheme } from "../components/ToggleTheme";
import moon from '../assets/moon.png'
import sun from '../assets/sun.png'
import '../css/layout.css'
export function Layout() {
  const [theme, setTheme] = useState("Theme-Light");
  const [image, setImage] = useState(moon);

  function toggleTheme() {
    if (theme === "Theme-Light") {
      setTheme("Theme-Dark");
      setImage(sun);
    } else {
      setTheme("Theme-Light");
      setImage(moon);
    }
  }

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <>
      <nav className="">
        <ToggleTheme theme={theme} onClick={toggleTheme} img={image} />
        <Link to="/">Home</Link>
        <Link to="hola">Hola</Link>
        <Link to='hi'>Hi</Link>
      </nav>

      <main>
        
        <Outlet />
      </main>
      <footer className="mt-96 sticky">
      </footer>
    </>
  );
}
