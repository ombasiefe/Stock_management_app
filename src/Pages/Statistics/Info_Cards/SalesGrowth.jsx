import React, { useState, useEffect } from 'react';
import API_URL from '../../../api';
import toast from 'react-hot-toast';
import axios from 'axios';

function SalesGrowth() {
    const [salesGrowth, setSalesGrowth] = useState(null);
    const token = localStorage.getItem('token');

    useEffect(() => {
        axios.get(`${API_URL}/analytics/statistics/sales-growth`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => {
                console.log('Sales_Growth:', res.data);
                setSalesGrowth(res.data);
            })
            .catch(err => {
                toast.error('Sales Growth could not be calculated!');
                console.error(err);
            });
    }, [token]);

    const growth = salesGrowth?.sales_growth;
    const percentage = Number(growth);

    const barWidth = Number.isFinite(percentage)
        ? Math.min(Math.abs(percentage), 100)
        : 0;

    return (
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/70 shadow-sm">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                        Sales Growth
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                        Sales performance overview
                    </p>
                </div>

                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                    <svg
                        className="w-5 h-5 text-green-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.8"
                            d="M3 17l6-6 4 4 8-8M14 7h7v7"
                        />
                    </svg>
                </div>
            </div>

            {/* Main Metric */}
            <div className="mt-6 flex items-end justify-between">
                <div>
                    <span className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {salesGrowth === null
                            ? '...'
                            : growth === null
                                ? 'New activity'
                                : `${Number.isFinite(percentage) ? percentage.toFixed(2) : '0.00'}%`}
                    </span>

                    <p className="text-xs text-slate-400 mt-1">
                        Compared to previous period
                    </p>
                </div>

                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-50 text-green-500 dark:bg-blue-500/10">
                    Last {salesGrowth?.period ?? 30} days
                </span>
            </div>

            {/* Progress Bar */}
            <div className="mt-5">
                <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                    <div
                        className={`h-full rounded-full transition-all duration-700 ${percentage < 0 ? 'bg-rose-500' : 'bg-emerald-500'
                            }`}
                        style={{
                            width: `${barWidth}%`
                        }}
                    />
                </div>
            </div>

            {/* Description */}
            <div className="mt-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                    <svg
                        className="w-4 h-4 text-blue-600 dark:text-blue-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.8"
                            d="M3 17l6-6 4 4 8-8"
                        />
                    </svg>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                    {growth === null
                        ? 'Sales have started in the current period, with no previous sales to compare.'
                        : percentage > 0
                            ? 'Your sales increased compared to the previous period.'
                            : percentage < 0
                                ? 'Your sales decreased compared to the previous period.'
                                : 'Your sales remained unchanged compared to the previous period.'}
                </p>
            </div>

        </div>
    );
}

export default SalesGrowth;