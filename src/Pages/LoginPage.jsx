import React, { useState } from 'react'
import Logo from "../images/Smartventory_Logo._Horizontalpng-removebg-preview(1).png"
import { useNavigate } from 'react-router-dom';
import { FaRegUser, FaLock } from "react-icons/fa";
import axios from 'axios';
import toast from 'react-hot-toast';
import API_URL from '../api';
function LoginPage() {
    const navigate = useNavigate();
    //    const [Login, Set_Login] = useState(false);
    const User_Login = async () => {
        const username = document.getElementById('username_field').value;
        const password = document.getElementById('password_field').value;

        try {
            const res = await axios.post(`${API_URL}/login`, {
                username,
                password
            });

            if (res.data.token) {
                localStorage.setItem("token", res.data.token);
                toast.success("Logged in Successfully !");
                toast.custom((t) => (
                    <div>
                        <span>Welcome Back <b>{username}</b></span>
                    </div>
                ));
                navigate("/my-dashboard");
            }
            else {
                toast.error("Invalid Username or Password !");
            }
        }
        catch (err) {
            toast.error('Login failed !');

            console.error("Login error:", err);
            console.error("Status:", err.response?.status);
            console.error("Server response:", err.response?.data);
        }
    }
    return (
        <div>
            <img src={Logo} alt='Logo' className='h-24 transition-transform bg-white rounded-md duration-500 hover:scale-110 hover:rotate-3' />
            <div className="hero bg-base-200 min-h-screen">
                <div className="hero-content flex-col lg:flex-row">
                    <div className="text-center lg:text-left ">
                        <h1 className="text-5xl font-bold ">Login now!</h1>
                        <p className="py-6">
                            Log in to manage your stock with ease and efficiency. Reduce stress, stay organized, and let your dashboard help you stay in control—so you can focus, relax, and keep moving forward.
                        </p>
                    </div>
                    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl transition-transform duration-500 open:scale-110">
                        <div className="card-body ">
                            <fieldset className="fieldset">
                                <div className='flex'>
                                    <FaRegUser className='mt-3 mx-2' />
                                    <label className="label text-orange-400">Username</label>
                                </div>
                                <input type="text" className="input border-gray-50" placeholder="Username" id='username_field' />
                                <div className='flex'>
                                    <FaLock className='mt-3 mx-2' />
                                    <label className="label text-orange-400">Password</label>
                                </div>
                                <input type="password" className="input border-gray-50" placeholder="Password" id='password_field' />
                                <div><a className="link link-hover">Forgot password?</a></div>
                                <button className="btn btn-neutral mt-4 bg-[#283756] text-orange-400" onClick={() => User_Login()}>Login</button>
                            </fieldset>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoginPage                                             