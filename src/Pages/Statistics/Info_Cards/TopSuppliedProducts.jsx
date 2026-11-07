import axios from 'axios'
import React, { useEffect, useState } from 'react'
import API_URL from '../../../api'
import toast from 'react-hot-toast';

function TopSuppliedProducts() {
    const token = localStorage.getItem("token");
    const [topSuppliedProducts, setTopSuppliedProducts] = useState([]);
    const [period, setPeriod] = useState(0)
    useEffect(() => {
        axios.get(`${API_URL}/analytics/statistics/top10-supplied-products`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => {
                setTopSuppliedProducts(res.data.topSuppliedProducts);
                console.log("TopProducts:", res.data.topSuppliedProducts);
                setPeriod(res.data.period)
            })
            .catch(err => {
                toast.error("Top 10 Products could not be load !");
                console.error("Top products fetching:", err);
            })
    }, [])
    return (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700/70 shadow-sm overflow-hidden">

            {/* Header */}
            <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-700/70">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-slate-800 dark:text-white">
                            Top 10 Products
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Best-selling products over the last 30 days
                        </p>
                    </div>

                    <svg
                        className="w-6 h-6 text-blue-600 dark:text-blue-400"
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

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs uppercase text-slate-500 dark:text-slate-400">
                        <tr>
                            <th className="px-6 py-4 font-semibold">Rank</th>
                            <th className="px-6 py-4 font-semibold">Product Code</th>
                            <th className="px-6 py-4 font-semibold">Product Name</th>
                            <th className="px-6 py-4 font-semibold text-center">Sold Units</th>
                            <th className="px-6 py-4 font-semibold">Consumption Rate</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700/70">
                        {topProducts.length > 0 ? (
                            topSuppliedProducts.map((product, index) => (
                                <tr
                                    key={product.Prod_code}
                                    className="hover:bg-slate-50/50 dark:hover:bg-slate-700/10 transition-colors"
                                >
                                    <td className="px-6 py-4">
                                        <span className={`font-semibold ${index === 0
                                            ? 'text-amber-500'
                                            : index === 1
                                                ? 'text-slate-400'
                                                : index === 2
                                                    ? 'text-orange-500'
                                                    : 'text-slate-500 dark:text-slate-400'
                                            }`}>
                                            #{index + 1}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                                        {product.Prod_code}
                                    </td>

                                    <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">
                                        {product.Prod_name}
                                    </td>

                                    <td className="px-6 py-4 text-center font-semibold text-blue-600 dark:text-blue-400">
                                        {product.supplied_units}
                                    </td>

                                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                                        {Number(product.Supplyment_Rate).toFixed(2)}
                                        <span className="text-xs text-slate-400 ml-1">
                                            units/day
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="px-6 py-12 text-center text-sm text-slate-500 dark:text-slate-400">
                                    No product sales found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Footer */}
            <div className="px-6 py-3 border-t border-slate-200 dark:border-slate-700/70 flex items-center justify-between">
                <p className="text-xs text-slate-400">
                    Showing {topSuppliedProducts.length} of 10 products
                </p>

                <span className="text-xs text-slate-500 dark:text-slate-400">
                    Last {period} days
                </span>
            </div>

        </div>
    )
}

export default TopSuppliedProducts