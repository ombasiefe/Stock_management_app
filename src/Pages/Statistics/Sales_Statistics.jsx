import React from 'react'
import { createTheme, ThemeProvider } from '@mui/material/styles';
import SalesAnalytics_Line_Chart from '../../Charts/SalesAnalytics_Line_Chart';
import SearchedAnalytics_Line_Chart from '../../Charts/SearchedAnalytics_Line_Chart';
import { useState } from 'react';

export default function Sales_Statistics() {
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [SearchingBy_date, setSearchingBy_date] = useState(false);

    const Search_prods = () => {
        const from_date = document.getElementById('Statistics_date_from').value;
        const to_date = document.getElementById('Statistics_date_to').value;
        console.log("from-to", from_date, to_date);

        setFromDate(from_date);
        setToDate(to_date);
        setSearchingBy_date(true)
    }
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
                <h2>Sales Overview</h2>
                <ThemeProvider theme={dark}>
                    {
                        SearchingBy_date ? <SearchedAnalytics_Line_Chart from={fromDate} to={toDate} /> : <SalesAnalytics_Line_Chart />
                    }

                </ThemeProvider>
            </div>
        </div>
    )
}

