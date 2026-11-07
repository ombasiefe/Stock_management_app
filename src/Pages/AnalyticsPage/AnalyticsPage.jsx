import React from 'react'
import Sales_Statistics from '../Statistics/Sales_Statistics'
import ConsumptionActivity from '../Statistics/Info_Cards/ConsumptionActivity'
import InventoryCoverage from '../Statistics/Info_Cards/InventoryCoverage'
import SalesGrowth from '../Statistics/Info_Cards/SalesGrowth'
import TopProducts from '../Statistics/Info_Cards/TopProducts'
import TopSuppliedProducts from '../Statistics/Info_Cards/TopSuppliedProducts'
import MonthlySuppliesChart from '../../Charts/MonthlySuppliesChart'
function Statistics() {
    return (
        <div className='flex flex-col gap-4'>

            <div className='flex justify-between gap-1 overflow-x-scroll'>
                <ConsumptionActivity />
                <InventoryCoverage />
                <SalesGrowth />
            </div>
            <Sales_Statistics />
            <TopProducts />
            <MonthlySuppliesChart />
            <TopSuppliedProducts />
        </div>
    )
}

export default Statistics