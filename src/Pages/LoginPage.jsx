import React, { useState } from 'react'
import '../Css/LoginPage.css'
import { FaRegUser, FaLock } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
function LoginPage() {
    const navigate = useNavigate();
    //    const [Login, Set_Login] = useState(false);
    const User_Login = () => {
        const username = document.getElementById('username_field').value;
        const password = document.getElementById('password_field').value;
        console.log(username, password);
        axios.get(`http://localhost:8080/login/${username}/${password}`, { withCredentials: true })
            .then(res => {
                if (res.data.user) {
                    //localStorage.setItem("user_id", res.data.user.User_id)
                    alert(`Welcome back ${username}`)
                    navigate('/my-dashboard');
                } else {
                    alert('Invalid username or password !');
                }
            })
            .catch(err => {
                alert('User not found, Invalid username or password !');
                console.error('Login error:', err);
            });
    }
    return (
        <div style={{ marginTop: '100px' }}>
            <h1 style={{ color: 'gold' }}>Welcome Back ! </h1>
            <div id='Login_container'>
                <h2>Log-in</h2>
                <div className='Login_info'><FaRegUser /> Username <input type="text" id='username_field' style={{ marginLeft: '10px', backgroundColor: 'transparent', border: '1px solid white', padding: '3px', borderRadius: '5px', fontSize: '16px', color: 'white' }} /></div>
                <div className='Login_info'><FaLock /> Password <input type="password" id='password_field' style={{ marginLeft: '10px', backgroundColor: 'transparent', border: '1px solid white', padding: '3px', borderRadius: '5px', fontSize: '16px', color: 'white' }} /></div>
                <button id='login_btn' onClick={User_Login} >Log-in</button>
                <p>Don't have an account or forgot your login details ? <a href="/" style={{ color: 'gold' }}>Click here.</a></p>
            </div>
        </div>
    )
}

export default LoginPage                                             