import axios from "axios"

export const API_URL = 'http://localhost:3000/api'
export const API_PHOTO_URL = 'http://localhost:3000/static/'
// 'https://9ccmljfj-3000.euw.devtunnels.ms/static/'

const token = localStorage.getItem('token');

const $authHost = axios.create({
    baseURL: API_URL,
    timeout: 5000,

})

const $host = axios.create({
    baseURL: API_URL,
    timeout: 5000
})

const authInterceptor = config => {
    config.headers.authorization = `Bearer ${token}`
    return config;
}

$authHost.interceptors.request.use(authInterceptor);

export {
    $authHost,
    $host
}