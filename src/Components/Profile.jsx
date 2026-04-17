import axios, { Axios } from 'axios'
import React, { useEffect, useState } from 'react'
function Profile() {
    const [name, SetName] = useState("");
    useEffect(() => {
        axios.get("http://localhost:8080/profile", {
            withCredentials: true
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
            <div className="bg-neutral text-neutral-content w-14 rounded-full text-center py-2">
                <span className="text-3xl">{name}</span>
            </div>
        </div>
    )
}

export default Profile