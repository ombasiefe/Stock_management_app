import React from 'react'
import { BarChart } from '@mui/x-charts'
export default function BarChart() {
    return (
        <BarChart
            dataset={dataset}
            xAxis={[{ dataKey: 'month', tickPlacement, tickLabelPlacement }]}
            {...chartSetting}
        />
    )
}
