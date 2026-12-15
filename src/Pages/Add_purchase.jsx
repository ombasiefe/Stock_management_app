import React, { useEffect, useState } from "react";
import API_URL from "../api";
import axios from "axios";
import toast from "react-hot-toast";
import { MdAddShoppingCart } from "react-icons/md";
import { CiBarcode } from "react-icons/ci";
//Barcode Scanner
import 'react-barcode-scanner/polyfill'
import {
    BarcodeScanner,
} from 'react-barcode-scanner'

const Add_purchase = () => {
    const [barcode, setBarcode] = useState("");
    const [productName, setProductName] = useState("");
    const [prodCategory, setProdCategory] = useState(0);
    const [prodQuantity, setProductQuantity] = useState("");

    const [proCategoryName, setProdCategoryName] = useState("")
    const [quantity, setQuantity] = useState("");
    const [purchasedProduct, setPurchasedProduct] = useState([])
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768)
    const [showScanner, setShowScanner] = useState(false)
    const handleNumber = (number) => {
        setQuantity((prev) => `${prev}${number}`);
    };

    const handleDelete = () => {
        setQuantity((prev) => prev.slice(0, -1));
    };

    const handleClear = () => {
        setQuantity("");
    };
    const token = localStorage.getItem('token')
    const handleSearch = async () => {
        // Search product using barcode
        console.log("Searching barcode:", barcode);

        try {
            const product = await axios.get(`${API_URL}/dashboard/product/${barcode}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )
            if (product.data.quantity > 0) {
                if (product.data.Category) {
                    try {
                        const category = await axios.get(`${API_URL}/dashboard/category/${product.data.Category}`,
                            {
                                headers: {
                                    Authorization: `Bearer ${token}`
                                }
                            }
                        )
                        setProdCategoryName(category.data.Cat_name)
                        console.log("Product_Category:", category.data)
                    } catch (err) {
                        toast.error("Product category could not be found !")
                        console.error("Product category could not found !", err)
                    }
                }
            } else {
                toast.error("Product Does not exist")
                return
            }
            console.log("Product is:", product.data)
            setProductQuantity(product.data.Quantity || product.data.quantity);
            setProductName(product.data.Prod_name || product.data.prod_name)
            setProdCategoryName(product.data.Category || product.data.category)
        } catch (err) {
            toast.error('Product could not be found, please try again');
            console.error('Purchased product`s barcode could not found', err)
        }
    };

    const handleSave = () => {

        const purchaseData = {
            barcode,
            productName,
            quantity: Number(quantity),
        };
        setPurchasedProduct((prev) => [...prev, purchaseData]);
        console.log("Purchase:", purchasedProduct);
        setBarcode('');
        setProductName('');
        setQuantity('');
    };
    const AddSoldProduct = async () => {
        if (!token || token === "undefined" || token === "null") {
            toast.error("Please log in again.");
            return;
        }

        if (purchasedProduct.length === 0) {
            toast.error("No products added.");
            return;
        }
        try {
            const sal_date = new Date()
                .toISOString()
                .split("T")[0]
                .replace(/-/g, "/");

            // --------------------------------
            // 1. Create ONE purchase
            // --------------------------------

            const purchaseResponse = await axios.post(
                `${API_URL}/sold_products/new-purchase`,
                { sal_date },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const sal_id = purchaseResponse.data.purchase.sal_id;
            await Promise.all(
                purchasedProduct.map(async (prod) => {
                    const response = await axios.get(
                        `${API_URL}/dashboard/product/${prod.barcode}`,
                        {
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        }
                    );

                    const existingProduct = response.data;
                    if (existingProduct) {
                        const currentQuantity = Number(existingProduct.quantity);
                        const new_quantity =
                            currentQuantity - Number(prod.quantity);

                        await axios.patch(
                            `${API_URL}/dashboard/product/${prod.barcode}`,
                            {
                                quantity: new_quantity
                            },
                            {
                                headers: {
                                    Authorization: `Bearer ${token}`
                                }
                            }
                        );

                    }
                    await axios.post(
                        `${API_URL}/sold_products/new-sold-product`,
                        {
                            sal_id,
                            prod_code: prod.barcode,
                            quantity: prod.quantity
                        },
                        {
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        }
                    )
                }))
            toast.success("Purchase added successfully !")
            setPurchasedProduct([]);
        } catch (err) {
            console.error(
                "Error while inserting sold products:",
                err
            );

            toast.error("Purchase could not be added!");
        }
    }
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, [])

    return (
        <div className="min-h-screen bg-[#1b2026] px-6 py-7 text-[#b7c5d8]">

            <div className="mx-auto max-w-5xl">

                {/* ================= PAGE HEADER ================= */}
                <div className="mb-7">
                    <h1 className="text-3xl font-semibold text-[#b8c9df]">
                        Add Purchase
                    </h1>

                    <p className="mt-1 text-base text-[#7e8998]">
                        Scan a product and enter the purchase quantity.
                    </p>
                </div>


                {/* ================= MAIN CONTAINER ================= */}
                <div className="rounded-xl border border-[#30363e] bg-[#181d23] p-6 shadow-sm">

                    {/* Section Title */}
                    <div className="mb-6">
                        <h2 className="text-xl font-medium text-[#b8c9df]">
                            New Purchase
                        </h2>

                        <p className="mt-1 text-sm text-[#7e8998]">
                            Use the barcode scanner to find a product.
                        </p>
                    </div>


                    {/* ================= BARCODE ================= */}
                    <div className="mb-5">

                        <label className="mb-2 block text-sm font-medium text-[#aebed2]">
                            Barcode
                        </label>

                        <div className="flex gap-3">

                            <div className="flex w-full items-center gap-3">

                                {/* Barcode input container */}
                                <div className="relative flex-1">

                                    {/* Desktop barcode icon */}
                                    {!isMobile && (
                                        <svg
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8795a8]"
                                            width="21"
                                            height="21"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M3 5v14" />
                                            <path d="M7 5v14" />
                                            <path d="M11 5v14" />
                                            <path d="M15 5v14" />
                                            <path d="M19 5v14" />
                                            <path d="M21 5v14" />
                                        </svg>
                                    )}

                                    <input
                                        type="text"
                                        id="barcode"
                                        value={barcode}
                                        onChange={(e) => setBarcode(e.target.value)}
                                        required
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                handleSearch();
                                            }
                                        }}
                                        placeholder="Scan or enter barcode..."
                                        className={`h-14 w-full rounded-lg border border-[#2c333b] bg-[#20262d]
                ${isMobile ? "pl-14 pr-4" : "pl-12 pr-4"}
                text-base text-[#c5d2e3] outline-none transition
                placeholder:text-[#788494] focus:border-[#c96b38]`}
                                    />

                                    {/* Mobile scan button */}
                                    {isMobile && (
                                        <button
                                            type="button"
                                            onClick={() => setShowScanner(true)}
                                            className="absolute left-2 top-1/2 flex h-10 w-10
                           -translate-y-1/2 items-center justify-center
                           rounded-md bg-[#c96b38] text-white
                           transition hover:bg-[#b85e30]
                           active:scale-95"
                                            aria-label="Scan barcode"
                                        >
                                            <CiBarcode className="text-2xl" />
                                        </button>
                                    )}
                                </div>
                            </div>

                            {showScanner && (
                                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">

                                    {/* Scanner Popup */}
                                    <div className="relative flex h-[85dvh] w-[80vw] max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

                                        {/* Header */}
                                        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
                                            <div>
                                                <h2 className="text-lg font-semibold text-gray-900">
                                                    Scan Barcode
                                                </h2>
                                                <p className="text-sm text-gray-500">
                                                    Position the barcode inside the camera
                                                </p>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => setShowScanner(false)}
                                                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-xl text-gray-600 transition hover:bg-gray-200"
                                                aria-label="Close scanner"
                                            >
                                                &times;
                                            </button>
                                        </div>

                                        {/* Scanner Area */}
                                        <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black">
                                            <div className="h-full w-full">
                                                <BarcodeScanner
                                                    options={{
                                                        delay: 500,
                                                        formats: [
                                                            "ean_13",
                                                            "ean_8",
                                                            "upc_a",
                                                            "upc_e",
                                                            "code_128",
                                                            "code_39",
                                                            "itf",
                                                            "qr_code",
                                                        ],
                                                    }}
                                                    onCapture={(barcodes) => {
                                                        console.log("Detected barcodes:", barcodes);

                                                        const code = barcodes?.[0]?.rawValue;

                                                        if (!code) return;

                                                        console.log("The Barcode is:", code);

                                                        setBarcode(code);
                                                        handleSearch();
                                                        setShowScanner(false);
                                                    }}
                                                    onCameraError={(error) => {
                                                        console.error("Camera error:", error);
                                                    }}
                                                    onScanError={(error) => {
                                                        console.error("Scan error:", error);
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        {/* Footer */}
                                        <div className="border-t border-gray-200 bg-white px-4 py-3">
                                            <button
                                                type="button"
                                                onClick={() => setShowScanner(false)}
                                                className="w-full rounded-xl bg-gray-100 px-4 py-3 font-medium text-gray-700 transition hover:bg-gray-200"
                                            >
                                                Close Scanner
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            )}



                            {/* Search Button */}
                            <button
                                onClick={handleSearch}
                                className="flex h-14 items-center gap-2 rounded-lg border border-[#c96b38] bg-[#c96b38] px-6 text-base font-medium text-white transition hover:bg-[#b95e30]"
                            >

                                <svg
                                    width="19"
                                    height="19"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <circle cx="11" cy="11" r="7" />
                                    <path d="m20 20-4-4" />
                                </svg>

                                {!isMobile && 'Search'}

                            </button>

                        </div>
                    </div>


                    {/* ================= PRODUCT NAME ================= */}
                    <div className="mb-7 flex flex-row flex-wrap gap-6">

                        {/* Product Name */}
                        <div className="flex flex-1 flex-col gap-2">

                            <label className="block text-sm font-medium text-[#aebed2]">
                                Product Name
                            </label>

                            <div className="relative">

                                <svg
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8795a8]"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M4 4h6v6H4z" />
                                    <path d="M14 4h6v6h-6z" />
                                    <path d="M4 14h6v6H4z" />
                                    <path d="M14 14h6v6h-6z" />
                                </svg>

                                <p className="h-14 content-center w-full rounded-lg border border-[#2c333b] bg-[#20262d] pl-12 pr-4 text-base text-[#c5d2e3] outline-none transition">
                                    {productName === '' ? 'Product Name' : productName}
                                </p>

                            </div>
                        </div>

                        {/* Category */}
                        <div className="flex flex-1 flex-col gap-2">

                            <label className="block text-sm font-medium text-[#aebed2]">
                                Category
                            </label>

                            <div className="relative">

                                <svg
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8795a8]"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M4 4h6v6H4z" />
                                    <path d="M14 4h6v6h-6z" />
                                    <path d="M4 14h6v6H4z" />
                                    <path d="M14 14h6v6h-6z" />
                                </svg>

                                <p className="h-14 content-center w-full rounded-lg border border-[#2c333b] bg-[#20262d] pl-12 pr-4 text-base text-[#c5d2e3] outline-none transition">
                                    {proCategoryName === '' ? 'Category' : proCategoryName}
                                </p>

                            </div>
                        </div>
                        {/* Qurrent Stock */}
                        <div className="flex flex-1 flex-col gap-2">

                            <label className="block text-sm font-medium text-[#aebed2]">
                                Current Stock
                            </label>

                            <div className="relative">

                                <svg
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8795a8]"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M4 4h6v6H4z" />
                                    <path d="M14 4h6v6h-6z" />
                                    <path d="M4 14h6v6H4z" />
                                    <path d="M14 14h6v6h-6z" />
                                </svg>

                                <p className="h-14 content-center w-full rounded-lg border border-[#2c333b] bg-[#20262d] pl-12 pr-4 text-base text-[#c5d2e3] outline-none transition">
                                    {prodQuantity === '' ? 'Current Stock' : prodQuantity}
                                </p>

                            </div>
                        </div>

                    </div>


                    {/* ================= QUANTITY + CALCULATOR ================= */}
                    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">


                        {/* Quantity Display */}
                        <div className="rounded-lg border border-[#2c333b] bg-[#20262d] p-6">

                            <div className="mb-5">

                                <h3 className="text-lg font-medium text-[#b8c9df]">
                                    Purchase Quantity
                                </h3>

                                <p className="mt-1 text-sm text-[#7e8998]">
                                    Enter the number of units purchased.
                                </p>

                            </div>


                            {/* Large Quantity */}
                            <div className="flex md:min-h-[250px] sm:min-h-[150px] items-center justify-center">

                                <div className="text-center">

                                    <p className="text-7xl font-semibold tracking-tight text-[#c7d3e2]">
                                        {quantity || "0"}
                                    </p>

                                    <p className="mt-3 text-sm uppercase tracking-widest text-[#788494]">
                                        Units
                                    </p>

                                </div>

                            </div>


                            {/* Save */}
                            <button
                                onClick={handleSave}
                                className="flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-[#c96b38] text-base font-medium text-white transition hover:bg-[#b95e30] active:scale-[0.99]"
                            >

                                <MdAddShoppingCart className="text-xl" />


                                Add Purchase

                            </button>

                        </div>


                        {/* ================= CALCULATOR ================= */}
                        <div className="rounded-lg border border-[#2c333b] bg-[#20262d] p-5">

                            <div className="mb-5 flex items-center justify-between">

                                <div>
                                    <h3 className="text-lg font-medium text-[#b8c9df]">
                                        Quantity
                                    </h3>

                                    <p className="mt-1 text-sm text-[#7e8998]">
                                        Use keypad
                                    </p>
                                </div>

                                {/* Calculator Icon */}
                                <svg
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#c96b38"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <rect
                                        x="4"
                                        y="2"
                                        width="16"
                                        height="20"
                                        rx="2"
                                    />

                                    <line x1="8" y1="6" x2="16" y2="6" />

                                    <line x1="8" y1="10" x2="8" y2="10" />
                                    <line x1="12" y1="10" x2="12" y2="10" />
                                    <line x1="16" y1="10" x2="16" y2="10" />

                                    <line x1="8" y1="14" x2="8" y2="14" />
                                    <line x1="12" y1="14" x2="12" y2="14" />
                                    <line x1="16" y1="14" x2="16" y2="14" />

                                    <line x1="8" y1="18" x2="8" y2="18" />
                                    <line x1="12" y1="18" x2="12" y2="18" />
                                    <line x1="16" y1="18" x2="16" y2="18" />
                                </svg>

                            </div>


                            {/* Calculator */}
                            <div className="grid grid-cols-3 gap-3">

                                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(
                                    (number) => (
                                        <button
                                            key={number}
                                            onClick={() => handleNumber(number)}
                                            className="h-14 rounded-lg border border-[#303841] bg-[#1b2026] text-lg font-medium text-[#b9c7d8] transition hover:border-[#c96b38] hover:bg-[#252b32] hover:text-white active:scale-95"
                                        >
                                            {number}
                                        </button>
                                    )
                                )}


                                {/* Clear */}
                                <button
                                    onClick={handleClear}
                                    className="h-14 rounded-lg border border-[#303841] bg-[#1b2026] text-sm font-medium text-[#9caabd] transition hover:border-[#c96b38] hover:text-white"
                                >
                                    Clear
                                </button>


                                {/* Zero */}
                                <button
                                    onClick={() => handleNumber(0)}
                                    className="h-14 rounded-lg border border-[#303841] bg-[#1b2026] text-lg font-medium text-[#b9c7d8] transition hover:border-[#c96b38] hover:bg-[#252b32] hover:text-white active:scale-95"
                                >
                                    0
                                </button>


                                {/* Delete */}
                                <button
                                    onClick={handleDelete}
                                    className="h-14 rounded-lg border border-[#303841] bg-[#1b2026] text-lg font-medium text-[#9caabd] transition hover:border-[#c96b38] hover:text-white active:scale-95"
                                >
                                    ←
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
            <br />
            {
                purchasedProduct.length > 0 && (
                    <div className="w-fill ">
                        <table className="w-full text-left">
                            <thead className="bg-base-300">
                                <tr>
                                    <th className="px-4 py-3">Product Code</th>
                                    <th className="px-4 py-3">Product Name</th>
                                    <th className="px-4 py-3">Category</th>
                                    <th className="px-4 py-3">Quantity</th>
                                </tr>
                            </thead>

                            <tbody>
                                {purchasedProduct.map((product, index) => (
                                    <tr
                                        key={index}
                                        className="border-t border-white/10 hover:bg-base-200"
                                    >
                                        <td className="px-4 py-3">
                                            {product.barcode}
                                        </td>

                                        <td className="px-4 py-3">
                                            {product.productName}
                                        </td>
                                        <td className="px-4 py-3">
                                            {product.quantity}
                                        </td>
                                        <td className="px-4 py-3">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setPurchasedProduct(prev =>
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
                        <button
                            type="button"
                            onClick={AddSoldProduct}
                            className="w-full align-middle  rounded-lg bg-[#C46838] px-4 py-3 font-semibold text-white hover:opacity-90"
                        > Save
                        </button>
                    </div>
                )
            }

        </div >
    );
};

export default Add_purchase;