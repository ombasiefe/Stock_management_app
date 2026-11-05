import React, { useEffect, useState } from 'react'
import axios from 'axios'
import API_URL from '../../../api'
import toast from 'react-hot-toast'

function ConsumptionActivity() {
    const [consumptionActivity, setConsumptionActivity] = useState(0)
    const token = localStorage.getItem("token")
    useEffect(() => {
        axios.get(`${API_URL}/analytics/statistics/consumption-activity`,
            {
                headers:
                    { Authorization: `Bearer ${token}` }
            }
        ).then(res => {
            console.log("Consumption_activity", res)
            const ca = Number(res.data).toFixed(2)
            setConsumptionActivity(ca)
        })
            .catch(err => {
                toast.error("Consumption Activity could not be calculated !")
                console.error(err)
            }
            )
    }, [])
    return (
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Active Consumption Rate
            </span>
            <div className="flex items-baseline space-x-2 mt-1">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                    {consumptionActivity}%
                </span>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center">

                    10
                </span>
            </div>
        </div>
    )
}

export default ConsumptionActivity