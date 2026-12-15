import React from 'react'

import Most_Sold_Categories from '../../../Charts/Most_Sold_Categories'
import { ThemeProvider, createTheme } from '@mui/material/styles'
function Most_Sales_stats() {
    const dark = createTheme({
        palette: {
            mode: 'dark'
        }
    })
    return (

        <div style={{
            width: 'fit-content',

            borderRadius: '10px',
            backdropFilter: 'blur(10px)',
            color: 'white',
            padding: '10px',
            minWidth: '400px'
        }} className='border  border-[#4B5563]'>
            <h2>Sales By Category</h2>
            <ThemeProvider theme={dark}>
                <Most_Sold_Categories />
            </ThemeProvider>

        </div>
    )
}

export default Most_Sales_stats