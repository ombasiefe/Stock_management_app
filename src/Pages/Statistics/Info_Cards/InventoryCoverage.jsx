import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_URL from '../../../api';
import toast from 'react-hot-toast';

function InventoryCoverage() {
    const [inventoryCoverage, setInventoryCoverage] = useState({
        InventoryCoverage: 0,
        with_safe_stock: 0,
        total_products: 0,
        period: 30
    });

    const token = localStorage.getItem("token");

    useEffect(() => {
        axios.get(`${API_URL}/analytics/statistics/inventory-coverage`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => {
                console.log("InventoryCoverage", res.data);
                setInventoryCoverage(res.data);
            })
            .catch(err => {
                toast.error("Inventory Coverage could not be calculated!");
                console.error(err);
            });
    }, []);

    const percentage = Math.min(
        Math.max(Number(inventoryCoverage.InventoryCoverage) || 0, 0),
        100
    );

    return (
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-200 dark:border-slate-700/70 shadow-sm">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                        Inventory Coverage
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                        Stock availability overview
                    </p>
                </div>

                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                    <svg
                        className="w-5 h-5 text-blue-600 dark:text-blue-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.8"
                            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                        />
                    </svg>
                </div>
            </div>

            {/* Main Metric */}
            <div className="mt-6 flex items-end justify-between">
                <div>
                    <span className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {Number(inventoryCoverage.InventoryCoverage || 0).toFixed(2)}%
                    </span>
                    <p className="text-xs text-slate-400 mt-1">
                        Products with sufficient stock
                    </p>
                </div>

                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                    Last {inventoryCoverage.period} days
                </span>
            </div>

            {/* Progress Bar */}
            <div className="mt-5">
                <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                    <div
                        className="h-full rounded-full bg-blue-500 transition-all duration-700"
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
                        {inventoryCoverage.with_safe_stock} of {inventoryCoverage.total_products}
                    </span>
                    {" "}products have enough stock to cover the next {inventoryCoverage.period} days.
                </p>
            </div>

        </div>
    );
}

export default InventoryCoverage;