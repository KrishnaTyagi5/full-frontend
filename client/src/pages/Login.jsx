import React from 'react'
import { Navigate } from 'react-router-dom';

const login = () => {
    const [email, setEmail] = useState("");
    conat[pass, setPass] = useState("");
    const handleLogin = () =>
    {
        const res = userLogin(email,pass);
        if(res== "Login sucess"){
            //move to dashboard
            Navigate('/dashboard')
        }
        else{
            console.log(res);
        }
    }
    return (
        <div><form action="" method="post">
            <input type="text" name="email" value={(e) => setEmail(e.target)} />
            <input type="text" name="pass" value={(e) => setPass(e.target)} />
            <button type="submit">Login Now

            </button>
        </form>
        </div>
    )
}

export default login