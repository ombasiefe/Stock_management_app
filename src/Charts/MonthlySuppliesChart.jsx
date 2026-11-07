import React from 'react'

export default function MonthlySuppliesChart() {
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem('token');

        axios.get(`${API_URL}/analytics/statistics/supplies-vs-sales`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => {
                console.log("Supplies vs Sales:", res.data);
                setChartData(res.data.SuppliesVSsales);
            })
            .catch(err => {
                console.error("Error fetching Supplies vs Sales:", err);
            });

    }, []);

    const months = chartData.map(item => item.month_name);

    const suppliedUnits = chartData.map(item =>
        Number(item.supplied_units)
    );

    const consumedUnits = chartData.map(item =>
        Number(item.consumed_units)
    );

    return (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700/70 p-5">

            <div className="mb-4">
                <h2 className="text-lg font-bold text-slate-800 dark:text-white">
                    Supplies vs Consumption
                </h2>

                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Monthly comparison of supplied and consumed units
                </p>
            </div>

            <BarChart
                xAxis={[
                    {
                        data: months,
                        scaleType: 'band'
                    }
                ]}
                series={[
                    {
                        data: suppliedUnits,
                        label: 'Supplies'
                    },
                    {
                        data: consumedUnits,
                        label: 'Consumption'
                    }
                ]}
                height={300}
            />

        </div>
    );
}
