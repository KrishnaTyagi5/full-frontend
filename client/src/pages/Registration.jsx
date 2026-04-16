import React from 'react'

const Registration = () => {
    const [email, getEmail] = useState("");
    conat[pass, getPass] = useState("");
    const handleLogin = () =>
    {
        const res = userLogin(email,pass);
        if(res == "Login sucess"){
            //move to dashboard
            Navigate('/dashboard')
        }
        else{
            console.log(res);
        }
    }
  return (
    <div>Registration</div>
  )
}

export default Registration