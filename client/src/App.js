import { Route, Routes } from "react-router-dom";
import './utils/styles/style.css'
import { routes } from "./utils/routes";
function App() {
  return (
    <Routes>
      {routes.map(curr_route => (
        <Route path={curr_route.path} Component={curr_route.Component} />
      ))}
    </Routes>
  );
}

export default App;
