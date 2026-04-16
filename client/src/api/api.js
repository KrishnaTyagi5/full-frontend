import axios from 'axios'
import api from './api'
export const userLogin = async (email,pass)=>{
    try {
        const res = api.post("/user/login",(email,pass));
        return res.data;
    } catch (error) {
        console.log(error);
    }
}