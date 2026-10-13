import axios, { Axios } from 'axios'
import React, { useEffect, useState } from 'react'
import API_URL from '../api';
import { useNavigate } from 'react-router-dom';
function Profile() {
    const [name, SetName] = useState("");
    const navigate = useNavigate();
    useEffect(() => {
        axios.get(`${API_URL}/profile`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => {
                const u_name = res.data.name;
                SetName(u_name)
            })
            .catch(err => {
                console.error(err);
            });
    }, [])
    return (
        <div className="avatar avatar-placeholder mx-2">
            <div className="bg-neutral text-neutral-content w-14 rounded-full text-center py-2 cursor-pointer">
                <span className="text-3xl" onClick={() => navigate('settings')}>{name}</span>
            </div>
        </div>
    )
}

export default Profile