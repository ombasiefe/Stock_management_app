import * as React from 'react';
import { LineChart as Sales_Statistics } from '@mui/x-charts/LineChart';

const margin = { right: 24 };
const FoodsData = [4000, 3000, 2000, 2780, 1890, 2390, 3490];
const DrinksData = [2400, 1398, 9800, 3908, 4800, 3800, 4300];
const SpecialData = [7900, 4500, 6500, 5500, 8500, 2500, 1400];
const xLabels = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
];

export default function SimpleLineChart() {
    return (
        <Sales_Statistics
            height={250}
            series={[
                { data: FoodsData, label: 'General Products' },
                { data: DrinksData, label: 'Foods' },
                { data: SpecialData, label: 'Special Products' }
            ]}
            xAxis={[{ scaleType: 'point', data: xLabels }]}
            yAxis={[{ width: 50 }]}
            margin={margin}
        />
    );
}
