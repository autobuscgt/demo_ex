import Auth from "../pages/Authpage";
import CarPage from "../pages/CarPage";
import Homepage from "../pages/Homepage";
import NewYear from "../pages/NewYearPage";
import { ABOUT_ME, AUTH_ROUTE, CAR_PAGE_ROUTE, HOMEPAGE_ROUTE, NEWYEAR_ROUTE, REGISTER_ROUTE } from "./consts";

export const routes = [
    {
        path: AUTH_ROUTE,
        Component: Auth,
        name: 'Авторизация'
    },
    {
        path: REGISTER_ROUTE,
        Component: Auth,
        name: 'Регистрация'
    },
    {
        path: HOMEPAGE_ROUTE,
        Component: Homepage,
        name: 'Главная страница'
    },
    {
        path: ABOUT_ME,
        Component: Auth,
        name: 'Обо мне'
    },
    {
        path:CAR_PAGE_ROUTE,
        Component: CarPage
    },
    {
        path:NEWYEAR_ROUTE,
        Component: NewYear
    }
]