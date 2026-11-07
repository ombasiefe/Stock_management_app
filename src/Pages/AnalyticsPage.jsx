import React from 'react'
import Sales_Statistics from './Statistics/Sales_Statistics'
import Today_Sales_Number from './Statistics/Info_Cards/Today_Sales_Number'
import Today_Total_Transactions from './Statistics/Info_Cards/Today_Total_Transactions'
import Inventory_efficiency from './Statistics/Info_Cards/Inventory_efficiency'
import ConsumptionActivity from './Statistics/Info_Cards/ConsumptionActivity'
import InventoryCoverage from './Statistics/Info_Cards/InventoryCoverage'
import SalesGrowth from './Statistics/Info_Cards/SalesGrowth'

function Statistics() {
    return (
        <div className='flex flex-col gap-4'>
            <div className='flex justify-between gap-4'>
                <Today_Sales_Number />
                <Today_Total_Transactions />
                <Inventory_efficiency />
            </div>
            <div className='flex justify-between gap-1'>
                <ConsumptionActivity />
                <InventoryCoverage />
                <SalesGrowth />
            </div>
            <Sales_Statistics />

        </div>
    )
}

export default Statistics