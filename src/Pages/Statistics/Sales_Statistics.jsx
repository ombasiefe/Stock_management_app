import React from 'react'
import { createTheme, ThemeProvider } from '@mui/material/styles';
import SalesAnalytics_Line_Chart from '../../Charts/SalesAnalytics_Line_Chart';
const Search_prods = () => {
    //const from_date = document.getElementById('Statistics_from_date').value;
    //const to_date = document.getElementById('Statistics_to_date').value;
}
function Sales_Statistics() {
    const dark = createTheme({
        palette: {
            mode: 'dark'
        }
    })
    return (
        <div className='text-white'>
            {/* <h1 className='text-center text-2xl'>Statistics</h1><br /> */}
            <div className=' p-1 bg-white text-black rounded gap-2 flex flex-wrap justify-center items-center shadow-md '>
                <div className='w-fit items-center justify-center '>
                    <label className='my-3'>From </label>
                    <input type="date" id='Statistics_date_from' className='input bg-gray-500' />
                    <label className='my-3'> To </label>
                    <input type="date" id='Statistics_date_to' className='input bg-gray-500' />
                    <button type="submit" className='ml-2 text-orange-400 bg-[#2C3B59] p-2 rounded-md self-center' onClick={Search_prods}>Search</button>
                </div>
            </div>
            <br />
            <div style={{
                width: '100%',
                border: '1px solid white',
                backdropFilter: 'blur(10px)',
                borderRadius: '10px',
                color: 'white',
                padding: '5px, 3px, 0 , 3px',
                minWidth: '400px',
            }} className='text-center'>
                <h2>Last 7 days Sales</h2>
                <ThemeProvider theme={dark}>
                    <SalesAnalytics_Line_Chart />
                </ThemeProvider>
            </div>
        </div>
    )
}

export default Sales_Statistics
