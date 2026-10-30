import React from 'react'
import { CgPerformance } from "react-icons/cg";

function Inventory_efficiency() {
    return (
        <div className="card bg-base-100 w-max md:w-96 shadow-sm border border-white">
            <div className="card-body ">
                <div className='flex'>
                    <h1 className="card-title text-2xl hidden md:block">Inventory Efficiency </h1>
                    <CgPerformance className='text-4xl mx-4 text-green-500' />
                </div>
                <h2 className='text-3xl text-green-500'>80 %</h2>

            </div>
        </div>
    )
}

export default Inventory_efficiency