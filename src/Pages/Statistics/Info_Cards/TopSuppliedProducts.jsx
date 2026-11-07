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
        <div className="rounded-xl border border-slate-200 dark:border-slate-700/70 overflow-hidden">

            {/* Header */}
            <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-700/70">
                <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-lg border border-emerald-200 dark:border-emerald-800/60">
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
                                d="M21 8l-9-5-9 5m18 0l-9 5m9-5v8l-9 5m0-8L3 8m9 5v8m-9-13v8l9 5"
                            />
                        </svg>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-slate-800 dark:text-white">
                            Top 10 Supplied Products
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Products with the highest supplied quantities
                        </p>
                    </div>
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
                            <th className="px-6 py-4 font-semibold text-center">Supplied Units</th>
                            <th className="px-6 py-4 font-semibold">Supply Rate</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700/70">
                        {topSuppliedProducts.length > 0 ? (
                            topSuppliedProducts.map((product, index) => (
                                <tr
                                    key={product.Prod_code}
                                    className="hover:bg-slate-50/50 dark:hover:bg-slate-700/10 transition-colors"
                                >
                                    <td className="px-6 py-4">
                                        <span className="text-slate-500 dark:text-slate-400 font-medium">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                                        {product.Prod_code}
                                    </td>

                                    <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">
                                        {product.Prod_name}
                                    </td>

                                    <td className="px-6 py-4 text-center">
                                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                                            {product.supplied_units}
                                        </span>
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
                                <td
                                    colSpan="5"
                                    className="px-6 py-12 text-center text-sm text-slate-500 dark:text-slate-400"
                                >
                                    No product supply records found.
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