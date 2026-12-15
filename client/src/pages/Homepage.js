import Cards from "../components/Cards";
import NavBar from "../components/NavBar";
import { ThemeContext } from "..";
import { useContext, useState } from "react";

function Homepage() {
    const currTheme = useContext(ThemeContext);
    const [theme, setTheme] = useState(currTheme);
    const toggleTheme = () => {
        console.log(theme);
        return theme === 'dark' ? setTheme('light') : setTheme('dark');
    }
    return (
        <ThemeContext value={theme}>
            <div className={`main-container ${theme}`}>
                <NavBar />
                <div className="banner">
                    CAR DEALERSHIP
                </div>
                <button onClick={toggleTheme} className={`toggle-theme ${theme}`}></button>
                <Cards theme={theme} />
            </div>
        </ThemeContext>
    )
}
export default Homepage;