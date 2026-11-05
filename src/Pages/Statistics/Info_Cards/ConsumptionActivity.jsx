import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_URL from '../../../api';
import toast from 'react-hot-toast';

function ConsumptionActivity() {
    const [consumptionData, setConsumptionData] = useState({
        consumption_activity: 0,
        number_of_products_with_sales: 0,
        total_products: 0,
        period: 30
    });

    const token = localStorage.getItem("token");

    useEffect(() => {
        axios.get(`${API_URL}/analytics/statistics/consumption-activity`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => {
                console.log("Consumption_activity", res.data);
                setConsumptionData(res.data);
            })
            .catch(err => {
                toast.error("Consumption Activity could not be calculated!");
                console.error(err);
            });
    }, []);

    const percentage = Math.min(
        Math.max(Number(consumptionData.consumption_activity) || 0, 0),
        100
    );

    return (
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/70 shadow-sm">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                        Consumption Activity
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                        Product sales engagement
                    </p>
                </div>

                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 flex items-center justify-center">
                    <svg
                        className="w-5 h-5 text-emerald-600 dark:text-emerald-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.8"
                            d="M3 3v18h18M7 14l4-4 4 4 6-7"
                        />
                    </svg>
                </div>
            </div>

            {/* Main Metric */}
            <div className="mt-6 flex items-end justify-between">
                <div>
                    <span className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {Number(consumptionData.consumption_activity || 0).toFixed(2)}%
                    </span>
                    <p className="text-xs text-slate-400 mt-1">
                        Of your product catalogue
                    </p>
                </div>

                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                    Last {consumptionData.period} days
                </span>
            </div>

            {/* Progress Bar */}
            <div className="mt-5">
                <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                    <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-700"
                        style={{ width: `${percentage}%` }}
                    />
                </div>
            </div>

            {/* Description */}
            <div className="mt-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                    <svg
                        className="w-4 h-4 text-slate-500 dark:text-slate-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.8"
                            d="M20 7L10 17l-5-5"
                        />
                    </svg>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {consumptionData.number_of_products_with_sales} of {consumptionData.total_products}
                    </span>
                    {" "}products had at least one sale during this period.
                </p>
            </div>

        </div>
    );
}

export default ConsumptionActivity;