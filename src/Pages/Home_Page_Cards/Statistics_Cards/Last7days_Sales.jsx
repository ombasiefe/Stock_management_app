import React from 'react'
import LineChart from '../../../Charts/LineChart';
import { createTheme, ThemeProvider } from '@mui/material/styles';
function Last7days_Sales() {
    const dark = createTheme({
        palette: {
            mode: 'dark'
        }
    })
    return (
        <div style={{
            width: '100vw',
            border: '1px solid white',
            backdropFilter: 'blur(10px)',
            borderRadius: '10px',
            color: 'white',
            padding: '5px, 3px, 0 , 3px',
            minWidth: '400px',
        }} className='text-center'>
            <h2>Last 7 days Sales</h2>
            <ThemeProvider theme={dark}>
                <LineChart />
            </ThemeProvider>
        </div>
    )
}

export default Last7days_Sales
