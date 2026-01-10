import React from 'react'
import LineChart from '../../../Charts/LineChart';

function Last7days_Sales() {
    return (
        <div style={{
            width: '30svw',
            border: '1px solid white',
            backdropFilter: 'blur(10px)',
            borderRadius: '10px',
            color: 'white',
            padding: '5px, 3px, 0 , 3px',
            minWidth: '250px'
        }}>
            <h2>Last 7 days Sales</h2>
            <LineChart />
        </div>
    )
}

export default Last7days_Sales
