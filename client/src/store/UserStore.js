import {makeAutoObservable} from 'mobx'
export class UserStore {
    constructor() {
        user = {} || null;
        isAuth = false;
        makeAutoObservable(this);
    }
    setUser() {

    }
    setIsAuth(bool) {
        isAuth = bool;
    }
}
