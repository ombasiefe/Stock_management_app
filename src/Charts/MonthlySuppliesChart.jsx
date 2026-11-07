import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_URL from '../api';
import { BarChart } from '@mui/x-charts/BarChart';

export default function MonthlySuppliesChart() {
    const [chartData, setChartData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');

        axios.get(`${API_URL}/analytics/statistics/supplies-vs-sales`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => {
                setChartData(res.data.SuppliesVSsales || []);
            })
            .catch(err => {
                console.error("Error fetching Supplies vs Sales:", err);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const months = chartData.map(item => {
        const date = new Date(
            Number(item.year),
            Number(item.month) - 1
        );

        return date.toLocaleDateString('en-US', {
            month: 'short',
            year: 'numeric'
        });
    });

    const suppliedUnits = chartData.map(item =>
        Number(item.supplied_units) || 0
    );

    const consumedUnits = chartData.map(item =>
        Number(item.consumed_units) || 0
    );

    return (
        <div className="rounded-2xl border border-slate-200 dark:border-white overflow-hidden">
            <h2 className='text-center text-white text-lg'>Monthly Supplies VS Sales </h2>
            {/* Chart */}
            <div className="px-3 py-5 sm:px-6">
                {loading ? (
                    <div className="h-[330px] flex items-center justify-center text-sm text-slate-400">
                        Loading chart...
                    </div>
                ) : chartData.length > 0 ? (
                    <div className="w-full overflow-x-auto">
                        <div className="min-w-[500px]">
                            <BarChart
                                xAxis={[
                                    {
                                        data: months,
                                        scaleType: 'band',
                                        label: 'Month',
                                        labelStyle: {
                                            fill: '#ffffff',
                                        }
                                    }
                                ]}
                                yAxis={[
                                    {
                                        label: 'Units',
                                        tickMinStep: 1,
                                        labelStyle: {
                                            fill: '#ffffff',
                                        }
                                    }
                                ]}
                                series={[
                                    {
                                        data: suppliedUnits,
                                        label: 'Supplies',
                                        color: '#10b981',
                                        valueFormatter: value => `${value} units`
                                    },
                                    {
                                        data: consumedUnits,
                                        label: 'Consumption',
                                        color: '#3b82f6',
                                        valueFormatter: value => `${value} units`
                                    }
                                ]}
                                height={250}
                                margin={{ right: 24 }}
                                grid={{ horizontal: true }}
                                sx={{
                                    /* Fix: Target HTML legend label text color */
                                    "& .MuiChartsLegend-label": {
                                        color: "#ffffff !important",
                                        fill: "#ffffff !important",
                                    },
                                    "& .MuiChartsAxis-label": {
                                        fill: "#ffffff !important",
                                    },
                                    "& .MuiChartsAxis-tickLabel": {
                                        fill: "#ffffff !important",
                                    },
                                    "& .MuiChartsAxis-line, & .MuiChartsAxis-tick": {
                                        stroke: "#ffffff !important",
                                    }
                                }}
                                slotProps={{
                                    tooltip: { trigger: 'axis' },
                                    legend: {
                                        direction: 'row',
                                        position: { vertical: 'top', horizontal: 'middle' },
                                        padding: 0,
                                        labelStyle: {
                                            fill: '#ffffff',
                                            fontSize: 12,
                                        },
                                    },
                                }}
                            />
                        </div>
                    </div>
                ) : (
                    <div className="h-[330px] flex items-center justify-center text-sm text-slate-400">
                        No supply or consumption data available.
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="px-6 py-3 border-t border-slate-200 dark:border-slate-700/70 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                    Monthly stock movement
                </span>

                <span className="text-xs text-white">
                    Supplies / Consumption
                </span>
            </div>
        </div>
    );
}