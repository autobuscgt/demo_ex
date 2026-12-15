import { Route, Routes } from "react-router-dom";
import './utils/styles/style.css'
import { routes } from "./utils/routes";
import { useContext, useEffect } from "react";
import { ThemeContext } from ".";


function App() {
  const theme = useContext(ThemeContext);
  useEffect(() => {
    let current_status = localStorage.getItem('theme');
    if (!current_status) {
      localStorage.setItem('theme', theme);
    }
  })

  return (
    <Routes>
      {routes.map(curr_route => (
        <Route path={curr_route.path} Component={curr_route.Component} />
      ))}
    </Routes>
  );
}

export default App;
