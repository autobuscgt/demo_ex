import { Link } from "react-router-dom";
import { routes } from "../utils/routes";

function NavBar() {
    return (
        <div className="navbar">
            {routes.map(link => (
                <Link to={link.path}> {link.name} </Link>
            ))}
        </div>
    )
}
export default NavBar;