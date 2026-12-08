import { useState } from "react";
import { useLocation } from "react-router-dom";
import axios from 'axios'
function Auth() {
    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');

    const location = useLocation();

    async function postData() {
        const res = await axios.post('http://localhost:3000/api/auth/register', {
            login: login,
            password: password,
            phone_number: phone
        })
        localStorage.setItem('token', res.data.token)
    }
    return (
        <div className="auth-container">
            <div className="auth-form">
                <h1> {location.pathname === '/login' ? 'LOGIN' : 'REGISTER'} </h1>
                <div className="auth-content">
                    <input placeholder="Логин" value={login} onChange={(e) => setLogin(e.target.value)} />
                    <input placeholder="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    {
                        location.pathname === '/register' ?
                            <input placeholder="телефон" value={phone} onChange={(e) => setPhone(e.target.value)} /> :
                            ''
                    }
                    <button onClick={postData}>
                        {location.pathname === '/login' ? 'Авторизоваться' : 'Зарегистрироваться'}
                    </button>
                </div>

            </div>
        </div>
    )
}

export default Auth;