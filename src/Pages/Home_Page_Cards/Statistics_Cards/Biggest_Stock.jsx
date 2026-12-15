import React from 'react'
import PieChartTest from '../../../Charts/PieChartTest';

function Biggest_Stock() {
    const settings = {
        margin: { right: 5 },
        width: 200,
        height: 200,
        hideLegend: true,
    };

    return (
        <div style={{
            width: '30svw',
            border: '1px solid white',
            backdropFilter: 'blur(10px)',
            borderRadius: '10px',
            color: 'white',
            padding: '5px, 3px, 0 , 3px',
            minWidth: '250px'
        }} className='border-gray-600'>
            <h2>Biggest Stock</h2>
            <PieChartTest />
        </div>
    )
}

export default Biggest_Stock