import { useNavigate, useParams } from "react-router-dom";
import { $host, API_PHOTO_URL, API_URL } from "../http/api";
import { useEffect, useState } from "react";

function CarPage() {
    const { id } = useParams();
    const [data, setData] = useState([]);
    useEffect(() => {
        $host.get(`${API_URL}/cars/${id}`).then((item) => {
            setData(item.data.car);
        });
    }, [id])
    function getDonked() {
        window.location.href = 'https://www.youtube.com/watch?v=9JcP1LSR75I';
    }
    // console.log(data);
    return (
        <div className="current-page-container">
            <div className="current-page-card">
                <h1>{data.name}</h1>
                <p> brand: {data.brand} </p>
                <img src={`${API_PHOTO_URL}${data.img}`} alt="car-photo" />
                <p> id: {data.id} </p>
                <p> year: {data.year} </p>
                <p> price: {data.price} </p>
                <button onClick={getDonked}>Купить</button>
            </div>
        </div>
    )
}
export default CarPage;