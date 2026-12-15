import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { $host, API_URL } from "../http/api";
import { AUTH_ROUTE, REGISTER_ROUTE } from "../utils/consts";

function Auth() {

    const navigate = useNavigate('');
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [error, setError] = useState(null)
    const location = useLocation();
    
    const isRegister = location.pathname === REGISTER_ROUTE;
    const route = location.pathname === '/register' ? 'register' : 'login';

    async function postData() {
        try {
            const res = await $host.post(API_URL + `/auth/${route}`, {
                login: login,
                password: password,
                phone_number: phone
            })
            if (!res.data.token) throw new Error('Токен не получен')
            localStorage.setItem('token', res.data.token)
            navigate('/')
        } catch (error) {
            setError(error)
        }
    }
    return (
        <div className="auth-container">
            <div className="auth-form">
                <button onClick={() => navigate(-1)} style={{color:"white"}}>Назад</button>
                <h1> {location.pathname === '/login' ? 'LOGIN' : 'REGISTER'} </h1>
                <div className="auth-content">
                    <input placeholder="Логин" value={login} onChange={(e) => setLogin(e.target.value)} />
                    {
                        isRegister ?
                            <input placeholder="телефон" value={phone} onChange={(e) => setPhone(e.target.value)} /> :
                            ''
                    }
                    <input placeholder="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    <div className="auth-footer">
                        <button onClick={postData}>
                            {isRegister ? 'Зарегистрироваться' : 'Авторизоваться'}
                        </button>
                        <Link to={isRegister ? AUTH_ROUTE : REGISTER_ROUTE}>
                            {isRegister ? 'Авторизоваться' : 'Зарегистрироваться'}
                        </Link>
                    </div>
                    <p>{error ? error.status : ''}</p>
                </div>

            </div>
        </div>
    )
}

export default Auth;