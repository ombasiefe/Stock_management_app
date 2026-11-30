
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_URL from "../api";

import {
    LuSparkles,
    LuPackage,
    LuCalendarDays,
    LuShoppingCart,
    LuArrowRight,
} from 'react-icons/lu';

import { Document, Page, Font, Text, View, PDFDownloadLink, StyleSheet } from '@react-pdf/renderer'

function Ai_Supply_List() {

    const [supplyPeriod, setSupplyPeriod] = useState(7);
    const [loading, setLoading] = useState(false);
    const [supplyList, setSupplyList] = useState([]);
    const [error, setError] = useState('');

    const [products, setProducts] = useState([]);
    const [showPopup, setShowPopup] = useState(false)

    const [editable, setEditable] = useState(false)
    const token = localStorage.getItem('token');

    useEffect(() => {
        axios.get(`${API_URL}/products`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        ).then(res => {
            console.log("All products:", res.data);
            setProducts(res.data);
        })
    }, [])

    const getSupplyList = async (e) => {
        e.preventDefault();

        if (
            !Number.isInteger(Number(supplyPeriod)) ||
            supplyPeriod < 1 ||
            supplyPeriod > 365
        ) {
            setError('Please enter a valid period between 1 and 365 days.');
            return;
        }

        const token = localStorage.getItem('token');

        setLoading(true);
        setError('');
        setSupplyList(null);

        try {
            const response = await axios.post(
                `${API_URL}/ai/supply-list-generator/${supplyPeriod}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log('Supply list', response.data);
            setSupplyList(response.data.data.suggestions);

        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.message ||
                'Unable to generate the supply list. Please try again.'
            );

        } finally {
            setLoading(false);
        }
    };

    const quickPeriods = [7, 14, 30];

    //Adding extra product form handling (popup)
    const handleAddProduct = (e) => {

        const formData = new FormData(e.currentTarget)
        const prod_code = formData.get('prod_code');
        const supply_quantity = formData.get('supply_quantity')
        const selectedProduct = products.find(
            prod => String(prod.prod_code) === String(prod_code)
        );
        const newProd = {
            barcode: selectedProduct.prod_code,
            product_name: selectedProduct.prod_name,
            recommended_quantity: Number(supply_quantity)
        }
        setSupplyList(prev => [...prev, newProd])

    }

    //PDF PREPARATION 
    Font.register({
        family: 'NotoSans',
        fonts: [
            {
                src: '/fonts/NotoSans-Regular.ttf',
                fontWeight: 'normal'
            },
            {
                src: '/fonts/NotoSans-Bold.ttf',
                fontWeight: 'bold'
            }
        ]
    });
    const styles = StyleSheet.create({
        page: {
            paddingTop: 40,
            paddingBottom: 40,
            paddingHorizontal: 35,
            backgroundColor: '#ffffff',
            fontFamily: 'NotoSans'
        },

        title: {
            fontSize: 22,
            fontWeight: 'bold',
            color: '#263445',
            marginBottom: 6
        },

        date: {
            fontSize: 9,
            color: '#777777',
            marginBottom: 25
        },

        table: {
            width: '100%',
            borderWidth: 1,
            borderColor: '#dce1e8',
            borderRadius: 4
        },

        tableHeader: {
            flexDirection: 'row',
            backgroundColor: '#2868c7',
            borderBottomWidth: 1,
            borderBottomColor: '#2868c7',
            paddingVertical: 11,
            paddingHorizontal: 8
        },

        tableRow: {
            flexDirection: 'row',
            alignItems: 'center',
            minHeight: 38,
            paddingVertical: 9,
            paddingHorizontal: 8,
            borderBottomWidth: 1,
            borderBottomColor: '#e5e7eb'
        },

        barcode: {
            width: '28%',
            fontSize: 9,
            paddingRight: 5
        },

        product: {
            width: '47%',
            fontSize: 10,
            paddingRight: 5
        },

        quantity: {
            width: '25%',
            fontSize: 10,
            textAlign: 'center'
        },

        headerText: {
            color: '#ffffff',
            fontSize: 9,
            fontWeight: 'bold'
        },

        alternateRow: {
            backgroundColor: '#f5f7fa'
        }
    });

    const SupplyPDF = ({ supplyList }) => (
        <Document>
            <Page size="A4" style={styles.page} wrap>

                <Text style={styles.title}>
                    Supply List
                </Text>

                <Text style={styles.date}>
                    Date: {new Date().toLocaleDateString('el-GR')}
                </Text>

                <View style={styles.table}>

                    {/* Table Header */}
                    <View style={styles.tableHeader} fixed>
                        <Text style={[styles.barcode, styles.headerText]}>
                            Barcode
                        </Text>

                        <Text style={[styles.product, styles.headerText]}>
                            Product Name
                        </Text>

                        <Text style={[styles.quantity, styles.headerText]}>
                            Quantity
                        </Text>
                    </View>

                    {/* Table Rows */}
                    {supplyList.map((item, index) => (
                        <View
                            key={item.barcode ?? index}
                            style={[
                                styles.tableRow,
                                ...(index % 2 === 1
                                    ? [styles.alternateRow]
                                    : [])
                            ]}
                            wrap={false}
                        >
                            <Text style={styles.barcode}>
                                {item.barcode ?? '-'}
                            </Text>

                            <Text style={styles.product}>
                                {item.product_name ?? '-'}
                            </Text>

                            <Text style={styles.quantity}>
                                {item.recommended_quantity ?? '-'}
                            </Text>
                        </View>
                    ))}

                </View>

            </Page>
        </Document>

    )

    return (
        <div className="min-h-screen  p-4 md:p-6 lg:p-8">

            <div className="max-w-6xl mx-auto">

                {/* Page Header */}
                <div className="flex items-center gap-4 mb-8 bg-white p-4 rounded-md w-fit">

                    <div className="w-14 h-14 rounded-2xl bg-[#FBF0E9] flex items-center justify-center text-[#C76534]">
                        <LuSparkles size={28} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-[#273857]">
                            AI Supply Planner
                        </h1>

                        <p className="text-sm text-gray-500 mt-1">
                            Smarter supply decisions powered by AI.
                        </p>
                    </div>

                </div>

                {/* Supply Generator Card */}
                <div className="card bg-white border border-gray-200 shadow-sm rounded-2xl mb-6">

                    <div className="card-body p-5 md:p-8">

                        {/* Card Header */}
                        <div className="flex items-center gap-3 mb-2">

                            <div className="text-[#C76534]">
                                <LuCalendarDays size={23} />
                            </div>

                            <h2 className="text-lg font-bold text-[#273857]">
                                Planning Period
                            </h2>

                        </div>

                        <p className="text-sm text-gray-500 mb-5">
                            Select how many days ahead you want to plan.
                            AI will analyze your inventory and generate
                            a recommended supply list.
                        </p>

                        <form onSubmit={getSupplyList}>

                            {/* Period Input */}
                            <label className="label">
                                <span className="label-text font-semibold text-[#273857]">
                                    Forecast duration (days)
                                </span>
                            </label>

                            <input
                                type="number"
                                min="1"
                                max="365"
                                step="1"
                                value={supplyPeriod}
                                onChange={(e) => {
                                    setSupplyPeriod(
                                        e.target.value === ''
                                            ? ''
                                            : Number(e.target.value)
                                    );
                                    setError('');
                                }}
                                placeholder="Enter number of days"
                                className="input input-bordered w-full bg-white text-[#273857] focus:outline-none focus:border-[#C76534] focus:ring-1 focus:ring-[#C76534]"
                            />

                            {/* Quick Selection */}
                            <div className="mt-6">

                                <p className="text-xs font-bold tracking-wider text-gray-500 mb-3">
                                    QUICK SELECT
                                </p>

                                <div className="flex flex-wrap gap-2">

                                    {quickPeriods.map((days) => (

                                        <button
                                            key={days}
                                            type="button"
                                            onClick={() => {
                                                setSupplyPeriod(days);
                                                setError('');
                                            }}
                                            className={`btn btn-sm rounded-lg normal-case ${supplyPeriod === days
                                                ? 'bg-[#FBF0E9] border-[#C76534] text-[#C76534] hover:bg-[#F5E3D7]'
                                                : 'bg-white border-gray-200 text-[#273857] hover:bg-gray-100'
                                                }`}
                                        >
                                            {days} Days
                                        </button>

                                    ))}

                                </div>

                            </div>

                            {/* Error */}
                            {error && (
                                <div className="alert alert-error mt-5 text-sm">
                                    <span>{error}</span>
                                </div>
                            )}

                            <div className="divider my-5"></div>

                            {/* Generate Button */}
                            <button
                                type="submit"
                                disabled={
                                    loading ||
                                    !Number.isInteger(Number(supplyPeriod)) ||
                                    supplyPeriod < 1 ||
                                    supplyPeriod > 365
                                }
                                className="btn w-full bg-[#273857] hover:bg-[#1C2B43] border-none text-white rounded-xl normal-case text-base font-semibold min-h-12"
                            >

                                {loading ? (
                                    <>
                                        <span className="loading loading-spinner loading-sm"></span>
                                        Generating Supply List...
                                    </>
                                ) : (
                                    <>
                                        <LuSparkles size={19} />
                                        Generate Supply List
                                        <LuArrowRight size={18} />
                                    </>
                                )}

                            </button>

                        </form>

                    </div>

                </div>

                {/* Results Card */}
                <div className="card bg-white border border-gray-200 shadow-sm rounded-2xl">

                    <div className="card-body p-5 md:p-7">

                        {/* Results Header */}
                        <div className="flex items-center gap-3 mb-4">

                            <div className="w-10 h-10 rounded-xl bg-[#EDF1F7] flex items-center justify-center text-[#273857]">
                                <LuShoppingCart size={21} />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold text-[#273857]">
                                    Supply Recommendations
                                </h2>

                                <p className="text-xs text-gray-500">
                                    AI-generated inventory replenishment suggestions
                                </p>
                            </div>

                        </div>

                        {/* Empty State */}
                        {!supplyList && !loading && (

                            <div className="flex flex-col items-center justify-center text-center py-12">

                                <div className="w-16 h-16 rounded-full bg-[#FBF0E9] flex items-center justify-center text-[#C76534] mb-4">
                                    <LuPackage size={30} />
                                </div>

                                <h3 className="font-semibold text-[#273857]">
                                    No supply list generated yet
                                </h3>

                                <p className="text-sm text-gray-500 mt-2">
                                    Choose a planning period to get started.
                                </p>

                            </div>

                        )}

                        {/* Loading State */}
                        {loading && (

                            <div className="flex flex-col items-center justify-center py-12">

                                <span className="loading loading-spinner loading-lg text-[#C76534]"></span>

                                <p className="text-sm text-gray-500 mt-4">
                                    AI is analyzing your inventory...
                                </p>

                            </div>

                        )}

                        {/* Supply Table */}
                        {!loading && (

                            <div className="mt-3">

                                <div className="flex items-center justify-between mb-4 flex-wrap gap-2">

                                    <span className="badge bg-[#FBF0E9] text-[#C76534] border-none p-3">
                                        <LuSparkles size={14} className="mr-1" />
                                        AI Generated
                                    </span>

                                    <span className="text-sm text-gray-500">
                                        {supplyList.length} products recommended
                                    </span>

                                </div>

                                <div className="overflow-x-auto rounded-xl border border-gray-200">

                                    <table className="table table-zebra w-full">

                                        <thead>
                                            <tr className="bg-[#273857] text-white">
                                                <th>Product</th>

                                                <th className="text-center">Recommended Supply</th>
                                                <th className="text-center">Justification</th>
                                                <th>
                                                    <button className='p-3 bg-orange-500 text-white rounded-md'
                                                        onClick={() => setEditable(!editable)}>
                                                        {editable ? 'Cancel' : 'Edit'}
                                                    </button>
                                                </th>
                                            </tr>

                                        </thead>


                                        <tbody>

                                            {supplyList.map((item, index) => (

                                                <tr key={item.barcode || index} className='bg-white'>

                                                    {/* Product */}
                                                    <td className="font-semibold bg-white text-[#273857]">
                                                        {item.product_name || 'Unknown Product'}
                                                    </td>



                                                    {/* Recommended Supply */}
                                                    <td className="text-center bg-white">
                                                        {editable ? (
                                                            <input
                                                                type="number"
                                                                value={item.recommended_quantity ?? ''}
                                                                onChange={(e) => {
                                                                    const value = e.target.value;

                                                                    setSupplyList(prev =>
                                                                        prev.map((prod, i) =>
                                                                            i === index
                                                                                ? { ...prod, recommended_quantity: value }
                                                                                : prod
                                                                        )
                                                                    );
                                                                }}
                                                                className="w-20 rounded-lg border border-gray-300 px-2 py-1 text-center focus:border-blue-500 focus:outline-none"
                                                            />) :
                                                            (<span className="badgewhite bg- text-[#C76534] border-none font-bold p-3">
                                                                {item.recommended_quantity ?? '-'}
                                                            </span>)}
                                                    </td>

                                                    {/* Justification Tooltip */}
                                                    <td className="text-center bg-white" >

                                                        <div className="tooltip tooltip-left"
                                                            data-tip={item.justification || 'No justification available'}
                                                        >
                                                            <button
                                                                type="button"
                                                                className="btn btn-circle btn-ghost btn-sm text-[#C76534] hover:bg-[#FBF0E9]"
                                                            >
                                                                <span className="font-bold text-base border border-[#C76534] rounded-full w-5 h-5 flex items-center justify-center">
                                                                    i
                                                                </span>
                                                            </button>
                                                        </div>

                                                    </td>
                                                    {/* Delete Button */}
                                                    <td className="px-4 py-3 bg-white">
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setSupplyList(prev =>
                                                                    prev.filter((_, i) => i !== index)
                                                                );
                                                            }}
                                                            className="rounded-md bg-red-500 px-3 py-1 text-white hover:bg-red-600"
                                                        >
                                                            Delete
                                                        </button>
                                                    </td>

                                                </tr>

                                            ))}

                                        </tbody>

                                    </table>

                                    <div onClick={() => setShowPopup(true)}
                                        className='bg-orange-500 text-white  hover:scale-x-90 hover:cursor-pointer text-center p-2 rounded-md'>
                                        <button >Add +</button>
                                    </div>
                                </div>


                            </div>

                        )}

                    </div>
                </div>

                {showPopup && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

                        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

                            {/* Header */}
                            <div className="mb-6 flex items-start justify-between">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800">
                                        Add Extra Product
                                    </h2>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Add another product to your supply list.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setShowPopup(false)}
                                    className="rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-red-500"
                                >
                                    ✕
                                </button>
                            </div>

                            {/* Form */}
                            <form
                                id="popup"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    handleAddProduct(e);
                                }}
                                className="space-y-5"
                            >

                                {/* Product selection */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Select Product
                                    </label>

                                    <select
                                        name="prod_code"
                                        defaultValue=""
                                        required
                                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    >
                                        <option value="" disabled>
                                            Choose a product...
                                        </option>

                                        {products.map((prod) => (
                                            <option
                                                key={prod.prod_code}
                                                value={prod.prod_code}
                                            >
                                                {prod.prod_name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Quantity */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Supply Quantity
                                    </label>

                                    <input
                                        type="number"
                                        name="supply_quantity"
                                        min="1"
                                        required
                                        placeholder="Enter quantity"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />
                                </div>

                                {/* Buttons */}
                                <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">

                                    <button
                                        type="button"
                                        onClick={() => setShowPopup(false)}
                                        className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        className="rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-white hover:text-black active:scale-95"
                                    >
                                        + Add Product
                                    </button>

                                </div>
                            </form>
                        </div>
                    </div>
                )}

            </div>
            <PDFDownloadLink
                document={<SupplyPDF supplyList={supplyList} />}
                fileName="supply-list.pdf"
            >
                Download PDF
            </PDFDownloadLink>
        </div>


    );
}

export default Ai_Supply_List;
