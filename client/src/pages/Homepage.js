import Cards from "../components/Cards";
import NavBar from "../components/NavBar";

function Homepage() {
    
    return (
        <div>
            <NavBar />
                <div className="banner">
                    CAR DEALERSHIP
                </div>
            <Cards/>
        </div>
    )
}
export default Homepage;