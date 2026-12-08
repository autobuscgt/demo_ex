import { Route, Routes } from "react-router-dom";
import Homepage from './pages/Homepage';
import Authpage from './pages/Authpage';
import './utils/styles/style.css'
function App() {
  return (
    <Routes>
      <Route path="/" Component={Homepage}></Route>
      <Route path="/register" Component={Authpage}></Route>
      <Route path="/login" Component={Authpage}></Route>
    </Routes>
  );
}

export default App;
