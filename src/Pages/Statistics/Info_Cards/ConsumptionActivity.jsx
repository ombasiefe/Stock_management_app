import React from 'react'

function ConsumptionActivity() {
    return (
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Active Consumption Rate
            </span>
            <div className="flex items-baseline space-x-2 mt-1">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                    100%
                </span>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center">

                    10
                </span>
            </div>
        </div>
    )
}

export default ConsumptionActivity