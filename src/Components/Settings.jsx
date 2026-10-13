import React, { useEffect, useState } from 'react'
import axios from 'axios'
import API_URL from '../api'
import toast from 'react-hot-toast';

function Settings() {
    const [profileData, setProfileData] = useState([]);
    const token = localStorage.getItem('token')
    useEffect(() => {
        axios.get(`${API_URL}/profile_data`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => {
                console.log(res.data)
                setProfileData(res.data[0]);
            })
            .catch(err => {
                console.error(err);
            })

    }, [])

    const updateBusinessName = async () => {
        const business_name = document.getElementById(business_name).value;
        if (business_name === profileData.Business_name) {
            return;
        } else {
            await axios.patch(`${API_URL}/update-business_name`,
                {
                    Business_name: business_name
                },
                { headers: { Authorization: `Bearer ${token}` } }
            )
            toast.success("Business name updated successfully !");
        }
    }
    return (

        <div className="min-h-screen  p-6">
            <div className="mx-auto max-w-4xl">

                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-white">Settings</h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage your application preferences.
                    </p>
                </div>

                {/* General Settings */}
                <div className="mb-5 rounded-2xl border border-gray-100 bg-gray-300 p-5 shadow-sm flex flex-col">
                    <h2 className="mb-4 text-base font-bold text-gray-800">
                        General
                    </h2>

                    <div className="mb-4">
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Business name
                        </label>
                        <input
                            type="text"
                            id='business_name'
                            defaultValue={profileData.Business_name}
                            placeholder="My Food Business"
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-black py-3 text-sm outline-none focus:border-orange-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Language
                        </label>
                        <select className="w-full rounded-xl border text-black border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-orange-500">
                            <option>English</option>
                            <option>Greek</option>
                        </select>
                    </div><br />
                    <button
                        type="button"
                        className="rounded-xl bg-orange-500 px-6 py-3  text-sm font-semibold w-max text-white transition hover:bg-emerald-700 "
                        onClick={() => updateBusinessName}
                    >
                        Save changes
                    </button>
                </div>

                {/* Inventory Settings */}
                <div className="mb-5 rounded-2xl border border-gray-100 bg-gray-300 p-5 shadow-sm">
                    <h2 className="mb-4 text-base font-bold text-gray-800">
                        Inventory
                    </h2>

                    {[
                        ["Low stock alerts", "Notify me when products run low."],
                        ["Automatic barcode search", "Search products after scanning."],
                        ["Purchase notifications", "Confirm when a purchase is saved."],
                    ].map(([title, description]) => (
                        <div
                            key={title}
                            className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0 last:pb-0"
                        >
                            <div>
                                <p className="text-sm font-medium text-gray-800">{title}</p>
                                <p className="mt-1 text-xs text-gray-500">{description}</p>
                            </div>

                            <input
                                type="checkbox"
                                defaultChecked
                                className="h-4 w-4 cursor-pointer accent-orange-500 "
                            />
                        </div>
                    ))}
                </div>

                {/* Account Settings */}
                <div className="mb-6 rounded-2xl border border-gray-100 bg-gray-300 p-5 shadow-sm flex flex-col">
                    <h2 className="mb-4 text-base font-bold text-gray-800">
                        Account
                    </h2>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Username
                        </label>
                        <input
                            type="text"
                            defaultValue={profileData.Username}
                            placeholder="your username.. "
                            className="w-full rounded-xl border  text-black border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-orange-500"
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Email address
                        </label>
                        <input
                            type="email"
                            defaultValue={profileData.email}
                            placeholder="your@email.com"
                            className="w-full rounded-xl border  text-black border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-orange-500"
                        />


                    </div> {/* Save Button */}
                    <br />
                    <button
                        type="button"
                        className="rounded-xl bg-orange-500 px-6 py-3  text-sm font-semibold w-max text-white transition hover:bg-emerald-700 "
                    >
                        Save changes
                    </button>
                </div>



            </div>
        </div>

    )
}

export default Settings