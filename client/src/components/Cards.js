import { useEffect, useState } from "react";
import { $authHost, API_PHOTO_URL, API_URL } from "../http/api";
import { useNavigate } from "react-router-dom";

function Cards({theme}) {
    const [data, setData] = useState([]);
    const [error, setError] = useState('');
    const [currentSearch, setCurrentSearch] = useState('');
    const navigate = useNavigate()
    async function loadData() {
        try {
            const token = localStorage.getItem('token')
            if (!token) {
                setError('Нет токена')
            }
            const data = await $authHost.get(API_URL + '/cars/', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setData(data.data);
        } catch (error) {
            setError(error)
        }
    }
    const filteredData = data.filter(item => item.name.toLowerCase().includes(currentSearch.toLocaleLowerCase()) || item.brand.toLocaleLowerCase().includes(currentSearch.toLocaleLowerCase()))
    useEffect(() => {
        loadData();
    }, []);

    function navigateTo(id) {
        navigate(`car/${id}`)
    }
    return (
        <div>
            <search className={`search-box ${theme}`}>
                <input
                    placeholder="Поиск"
                    value={currentSearch}
                    onChange={(e) => setCurrentSearch(e.target.value)}
                />
            </search>
            <input type="checkbox" />
            {data ?
                <div className="cards-container">
                    {filteredData.map((item) => (
                        <div key={item.id} className="card">
                            <h1> {item.brand} </h1>
                            <h2> {item.name} </h2>
                            <img src={API_PHOTO_URL + item.img} alt="car-photo" />
                            <p> ID: <b> {item.id} </b></p>
                            <p> {item.price} $</p>
                            <button onClick={() => navigateTo(item.id)}>Подробнее</button>
                        </div>
                    ))}
                </div>
                : <div> {error} </div>
            }
        </div>
    )
}
export default Cards;