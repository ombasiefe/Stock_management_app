import React from 'react'
import Sales_Charts from '../../Charts/Sales_Charts'
const Search_prods = () => {
    //const from_date = document.getElementById('from_date').value;
    //const to_date = document.getElementById('to_date').value;
}
function Sales_Statistics() {
    return (
        <div className='text-white'>
            <h2>Sales Statistics</h2>
            <div className='w-auto bg-white p-2 rounded text-black'>
                <label > From </label>
                <input type="date" id="from_date" />
                <label > To </label>
                <input type="date" id="to_date" />
                <button type="submit" className='ml-1' onClick={Search_prods}> Search</button>
            </div>
            <div>
                {/* <Sales_Charts fromDate={from_date} toDate={to_date} /> */}
            </div>
        </div>
    )
}

export default Sales_Statistics
