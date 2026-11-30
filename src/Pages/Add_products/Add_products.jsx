import React, { useEffect, useState } from 'react'
import axios from 'axios';
import API_URL from "../../api"
import { AiOutlineBarcode } from "react-icons/ai";
import { AiOutlineProduct } from "react-icons/ai";
import { MdNumbers } from "react-icons/md";
import { IoMdSearch } from "react-icons/io";

import toast from 'react-hot-toast';


function Add_products() {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("")
    const [categories, setCategpries] = useState([])

    const [productData, setProductData] = useState([]);

    const [prodName, setProdName] = useState("");
    const [category, setCategory] = useState([]);
    const [categoryName, setCategoryName] = useState("");
    const [quantity, setQuantity] = useState("");

    const [visibleBox, setVisibleBox] = useState(true)
    // const [tot_quantity, setTot_quantity] = useState(0);
    // const [isActive, setIsActive] = useState(null);

    const [products, setProducts] = useState([])
    const [Db_product, setDb_product] = useState(false);
    const [prodCategory, setProdCAtegory] = useState("")

    const [OCRproducts, setOCRproducts] = useState([]);
    const [editable, setEditable] = useState(false);

    const resetForm = (formElement) => {
        // 1. Reset DOM form inputs
        if (formElement) formElement.reset();

        // 2. Clear state variables
        setProdName('');
        setQuantity(0);
        setCategory(null);
        setCategoryName('');
        setProductData(null);
        setImage(null);
        setPreview('');
    };
    const handleOCR = (event) => {
        const selected_file = event.target.files[0];

        if (selected_file) {
            setImage(selected_file)
        }
        const url = URL.createObjectURL(selected_file)
        setPreview(url);
    }
    async function apiCall() {
        try {
            const formData = new FormData();
            formData.append("image", image)

            const token = localStorage.getItem("token")

            const res = await axios.post(`${API_URL}/api/google-ocr`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        "Authorization": `Bearer ${token}`
                    }
                }
            );
            console.log("OCR products:", res.data)
            setOCRproducts(res.data.data)
        } catch (e) {
            console.error("An error occured while sending the image to OCR api:", e)
        }
    }
    useEffect(() => {
        axios.get(`${API_URL}/categories`, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
            .then(res => {
                setCategpries(res.data)
                // console.log(res)
            })
            .catch(err => {
                console.error("Erro fetching categories:", err)

            })

    }, [])
    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const barcode = e.target.prod_code.value;
        const newQuantity = Number(e.target.quantity.value);
        const sup_date = new Date().toISOString().split('T')[0].replace(/-/g, '/');
        const token = localStorage.getItem("token");
        if (!token || token === "undefined" || token === "null") {
            console.error("No valid token found. Please log in again.");
            return;
        }

        try {
            // Product already exists
            if (quantity > 0) {
                console.log("first")
                const currentQuantity = Number(quantity);
                const totalQuantity = currentQuantity + newQuantity;

                await axios.patch(
                    `${API_URL}/dashboard/product/${barcode}`,
                    {
                        quantity: totalQuantity
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setQuantity(totalQuantity);

                toast.success("Product quantity updated successfully!");

            }//product exist in general products table 
            else if (Db_product) {
                console.log("second")
                await axios.post(
                    `${API_URL}/dashboard/new_existing_prod`,
                    {
                        prod_code: barcode,
                        prod_name: e.target.prod_name.value,
                        quantity: newQuantity,
                        category: e.target.cat_id.value,
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )
                setDb_product(false);
            }

            else {
                console.log("last")
                // Product doesn't exist
                await axios.post(
                    `${API_URL}/dashboard/new_prod`,
                    {
                        prod_code: barcode,
                        prod_name: e.target.prod_name.value,
                        cat_id: e.target.cat_id.value,
                        quantity: newQuantity
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }

                );

                toast.success("Product added successfully!");

            }
            await axios.post(`${API_URL}/supplied_products/new-supply`,
                {
                    sup_date
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            await axios.post(`${API_URL}/supplied_products/new-supplied-product`,
                {
                    prod_code: barcode,
                    quantity: newQuantity
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                },
            )

            resetForm(form);
        } catch (err) {
            console.error("An ERROR in Frontend:", err);
            toast.error("Product could not be added!");
        }
    };
    const barcodeScan = async () => {
        const barcode = document.getElementById('barcode').value
        const token = localStorage.getItem('token');
        try {
            const res = await axios.get(`${API_URL}/dashboard/product/${barcode}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )
            if (res.data) {
                console.log("product found in db:", res.data);
                console.log(res.data.quantity)
                setDb_product(true);
                console.log("is DB product:", Db_product)
                setProdName(res.data.Prod_name || res.data.prod_name)
                console.log("product Name :", res.data.Prod_name || res.data.prod_name)
                console.log("product Category:", res.data.Category || res.data.category)
                setQuantity(res.data.quantity)

                const categoryRes = await axios.get(`${API_URL}/dashboard/category/${res.data.cat_id || res.data.category}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )
                console.log("CATEGORY:", categoryRes.data.Cat_name)
                setCategory(categoryRes.data);
                setCategoryName(categoryRes.data.Cat_name);
                setProdCAtegory(String(categoryRes.data.Cat_ID));

                return;
            }
            try {
                const APIres = await axios.get(`https://world.openfoodfacts.net/api/v2/product/${barcode}?fields=product_name,categories_tags`)
                if (APIres.data) {
                    setProductData(APIres.data);
                    console.log(APIres)
                    setProdName(productData.product.product_name);

                    setCategoryName(productData.product.categories_tags[0]);
                    console.log(APIres.data)
                    console.log("Category:", categoryName)
                } else {
                    console.log("Product not found anywhere.");
                    toast.error("Product not found.");
                }

            } catch (err) {
                console.error("Product could not be found in API ")
                toast.error("Product could not be found via API ")
            }
        } catch (err) {
            console.error("Error finding product:", err);
            toast.error("Product could not be found in db")
        }

    }
    const handleMultipleSubmit = (e) => {
        e.preventDefault();

        const form = e.target;

        const product = {
            prod_code: form.prod_code.value,
            prod_name: form.prod_name.value,
            cat_id: Number(form.cat_id.value),
            quantity: Number(form.quantity.value)
        };

        setProducts(prev => [...prev, product]);

        resetForm(form);
    };
    const AddMultipleSuppliedProducts = async () => {
        const token = localStorage.getItem("token");

        if (!token || token === "undefined" || token === "null") {
            toast.error("Please log in again.");
            return;
        }

        if (products.length === 0) {
            toast.error("No products added.");
            return;
        }

        try {
            console.log("IT WORKS")
            const sup_date = new Date()
                .toISOString()
                .split("T")[0]
                .replace(/-/g, "/");

            // --------------------------------
            // 1. Create ONE supply
            // --------------------------------

            const supplyResponse = await axios.post(
                `${API_URL}/supplied_products/new-supply`,
                { sup_date },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const sup_id = supplyResponse.data.supply.sup_id;

            // --------------------------------
            // 2. Process every product
            // --------------------------------

            await Promise.all(
                products.map(async (prod) => {

                    // Check whether product already exists
                    const response = await axios.get(
                        `${API_URL}/dashboard/product/${prod.prod_code}`,
                        {
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        }
                    );

                    const existingProduct = response.data;
                    console.log("existingProduct:", existingProduct)

                    // -----------------------------
                    // Product already exists
                    // -----------------------------

                    if (existingProduct.quantity > 0) {

                        const currentQuantity =
                            Number(existingProduct.quantity);

                        const totalQuantity =
                            currentQuantity + Number(prod.quantity);

                        await axios.patch(
                            `${API_URL}/dashboard/product/${prod.prod_code}`,
                            {
                                quantity: totalQuantity
                            },
                            {
                                headers: {
                                    Authorization: `Bearer ${token}`
                                }
                            }
                        );

                    }
                    //------------------------------
                    //Product already exists in products table
                    //------------------------------
                    else if (Db_product) {
                        await axios.post(
                            `${API_URL}/dashboard/new_existing_prod`,
                            {
                                prod_code: prod.prod_code,
                                prod_name: prod.prod_name.value,
                                quantity: prod.quantity,
                                category: prod.cat_id,
                            },
                            {
                                headers: {
                                    Authorization: `Bearer ${token}`
                                }
                            }
                        )
                        setDb_product(false);

                    }
                    // -----------------------------
                    // Product doesn't exist
                    // -----------------------------

                    else {

                        await axios.post(
                            `${API_URL}/dashboard/new_prod`,
                            {
                                prod_code: prod.prod_code,
                                prod_name: prod.prod_name,
                                cat_id: prod.cat_id,
                                quantity: prod.quantity
                            },
                            {
                                headers: {
                                    Authorization: `Bearer ${token}`
                                }
                            }
                        );
                    }


                    // --------------------------------
                    // 3. Add product to the supply
                    // --------------------------------

                    await axios.post(
                        `${API_URL}/supplied_products/new-supplied-product`,
                        {
                            sup_id,
                            prod_code: prod.prod_code,
                            quantity: prod.quantity
                        },
                        {
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        }
                    );
                })
            );

            toast.success("Supply added successfully!");

            // Empty the list after everything succeeded
            setProducts([]);

        } catch (err) {

            console.error(
                "Error while inserting multiple supplied products:",
                err
            );

            toast.error("Supply could not be added!");
        }
    };

    const editOCRProducts = (index, name, value) => {
        // 1. Create a copy of the current products array
        const updatedProducts = [...OCRproducts];

        // 2. Update the specific property of the object at that index
        updatedProducts[index] = {
            ...updatedProducts[index],
            [name]: value // Dynamic key (e.g., 'barcode', 'product_name', 'new_quantity')
        };

        // 3. Save the new array back into state
        setOCRproducts(updatedProducts);
        console.log("updatedProducts", updatedProducts)
    }

    const AddOCRProducts = async () => {
        const token = localStorage.getItem("token");

        if (!token || token === "undefined" || token === "null") {
            toast.error("Please log in again.");
            return;
        }

        if (OCRproducts.length === 0) {
            toast.error("No products added.");
            return;
        }

        try {
            const sup_date = new Date()
                .toISOString()
                .split("T")[0]
                .replace(/-/g, "/");

            // --------------------------------
            // 1. Create ONE supply
            // --------------------------------

            const supplyResponse = await axios.post(
                `${API_URL}/supplied_products/new-supply`,
                { sup_date },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const sup_id = supplyResponse.data.supply.sup_id;
            console.log("OCR products:", OCRproducts)
            // --------------------------------
            // 2. Process every product
            // --------------------------------

            await Promise.all(
                OCRproducts.map(async (ocr_prod) => {

                    // Check whether product already exists
                    const response = await axios.get(
                        `${API_URL}/dashboard/product/${ocr_prod.barcode}`,
                        {
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        }
                    );

                    const existingProduct = response.data;
                    console.log("existing OCR product: ", existingProduct)

                    // -----------------------------
                    // Product already exists
                    // -----------------------------

                    if (existingProduct.quantity > 0) {
                        console.log("first")
                        const currentQuantity =
                            Number(existingProduct.quantity);

                        const totalQuantity =
                            currentQuantity + Number(ocr_prod.new_quantity);

                        await axios.patch(
                            `${API_URL}/dashboard/product/${ocr_prod.barcode}`,
                            {
                                quantity: totalQuantity
                            },
                            {
                                headers: {
                                    Authorization: `Bearer ${token}`
                                }
                            }
                        );

                    }
                    //------------------------------
                    //Product already exists in products table
                    //------------------------------
                    else if (existingProduct) {
                        console.log("second")
                        await axios.post(
                            `${API_URL}/dashboard/new_existing_prod`,
                            {
                                prod_code: ocr_prod.barcode,
                                prod_name: ocr_prod.product_name,
                                quantity: Number(ocr_prod.new_quantity),
                                category: Number(ocr_prod.category_id) || Number(existingProduct.Category),
                            },
                            {
                                headers: {
                                    Authorization: `Bearer ${token}`
                                }
                            }
                        )
                        setDb_product(false);

                    }
                    // -----------------------------
                    // Product doesn't exist
                    // -----------------------------

                    else {
                        console.log("last")
                        await axios.post(
                            `${API_URL}/dashboard/new_prod`,
                            {
                                prod_code: ocr_prod.barcode,
                                prod_name: ocr_prod.product_name,
                                cat_id: Number(ocr_prod.category_id),
                                quantity: Number(ocr_prod.new_quantity)
                            },
                            {
                                headers: {
                                    Authorization: `Bearer ${token}`
                                }
                            }
                        );
                    }


                    // --------------------------------
                    // 3. Add product to the supply
                    // --------------------------------

                    await axios.post(
                        `${API_URL}/supplied_products/new-supplied-product`,
                        {
                            sup_id,
                            prod_code: ocr_prod.barcode,
                            quantity: Number(ocr_prod.new_quantity)
                        },
                        {
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        }
                    );
                })
            );

            toast.success("Supply from OCR added successfully!");

            // Empty the list after everything succeeded
            setOCRproducts([]);

        } catch (err) {

            console.error(
                "Error while inserting OCR products:",
                err
            );

            toast.error("Supply could not be added!");
        }
    };

    return (
        <div className="flex flex-col gap-6">

            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold">Add Products</h1>
                <p className="text-sm opacity-70">
                    Add products using OCR or enter them manually.
                </p>
            </div>

            {/* OCR Section */}
            <div className="rounded-xl border border-white/10 bg-base-200 p-4">
                <h2 className="mb-4 text-lg font-semibold">
                    Scan Products with OCR
                </h2>

                <div className="flex flex-wrap items-center gap-4">
                    <input
                        type="file"
                        className="file-input bg-[#C46838]"
                        id="selected_file"
                        onChange={handleOCR}
                    />

                    <button
                        type="button"
                        className="rounded-lg bg-[#C46838] px-5 py-2 text-white hover:opacity-90"
                        onClick={apiCall}
                    >
                        Send
                    </button>

                    {preview && (
                        <img
                            src={preview}
                            alt="Product preview"
                            className="h-24 w-24 rounded-lg border object-contain"
                        />
                    )}
                </div>
            </div>

            {OCRproducts.length > 0 && (
                <div className="mt-6 overflow-x-auto rounded-lg border border-white/10">
                    <table className="w-full text-left" >
                        <thead className="bg-base-300">
                            <tr>
                                <th className="px-4 py-3">Product Code</th>
                                <th className="px-4 py-3">Product Name</th>
                                <th className="px-4 py-3">Category</th>
                                <th className="px-4 py-3">Current Quantity</th>
                                <th className="px-4 py-3">Quantity</th>
                                <th>
                                    <button className='px-4 py-3 border border-white rounded-md'
                                        onClick={() => setEditable(!editable)}>
                                        {editable ? 'Cancel' : 'Edit'}
                                    </button>
                                </th>
                            </tr>

                        </thead>

                        <tbody>

                            {OCRproducts.map((product, index) => (

                                <tr
                                    key={index}
                                    className="border-t border-white/10 hover:bg-base-200"
                                >

                                    <td className="px-4 py-3">
                                        {editable ? (
                                            <input type="text" name="barcode" value={product.barcode} onChange={(e) => editOCRProducts(index, 'barcode', e.target.value)} />
                                        ) : product.barcode}
                                    </td>

                                    <td className="px-4 py-3">
                                        {editable ? (
                                            <input type="text" name="product_name" value={product.product_name} onChange={(e) => editOCRProducts(index, 'product_name', e.target.value)} />
                                        ) : product.product_name}
                                    </td>

                                    <td className="px-4 py-3">
                                        <select
                                            name="cat_id"
                                            className="select w-full"
                                            required
                                            value={product.category_id}
                                            onChange={(e) => setProdCAtegory(e.target.value)}
                                        >


                                            <option value="" disabled>
                                                Select a category
                                            </option>

                                            {categories.map((cat) => (
                                                <option
                                                    value={cat.Cat_ID}
                                                    key={cat.Cat_ID}
                                                    defaultValue={product.category_id}
                                                >
                                                    {cat.Cat_name}
                                                </option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="px-4 py-3">
                                        {product.current_quantity || 0}
                                    </td>

                                    <td className="px-4 py-3">
                                        {editable ? (
                                            <input type="number" name="new_quantity" value={product.new_quantity} onChange={(e) => editOCRProducts(index, 'new_quantity', e.target.value)} />
                                        ) : product.new_quantity}
                                    </td>

                                    <td className="px-4 py-3">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setOCRproducts(prev =>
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
                        onClick={AddOCRProducts}
                        className="w-full align-middle  rounded-lg bg-[#C46838] px-4 py-3 font-semibold text-white hover:opacity-90"
                    > Save
                    </button>
                </div>
            )}

            {/* Manual Product Insertion */}
            <div className="rounded-xl border border-white/10 bg-base-200 p-4">

                <h2 className="mb-4 text-lg font-semibold">
                    Manual Product Insertion
                </h2>

                {/* Toggle Buttons */}
                <div className="mb-6 flex rounded-lg bg-base-300 p-1">
                    <button
                        type="button"
                        onClick={() => setVisibleBox(true)}
                        className={`flex-1 rounded-md px-4 py-2 transition ${visibleBox
                            ? "bg-[#C46838] text-white shadow"
                            : "hover:bg-base-100"
                            }`}
                    >
                        Single Product
                    </button>

                    <button
                        type="button"
                        onClick={() => setVisibleBox(false)}
                        className={`flex-1 rounded-md px-4 py-2 transition ${!visibleBox
                            ? "bg-[#C46838] text-white shadow"
                            : "hover:bg-base-100"
                            }`}
                    >
                        Multiple Products
                    </button>
                </div>

                {/* Only the selected form is rendered */}
                {visibleBox ? (
                    <form
                        key="single"
                        method="POST"
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-4"
                    >
                        {/* Single Product Form */}
                        <input type="hidden" name='formType' value='single' />
                        <div className="flex flex-col gap-4">

                            <div className="flex flex-wrap items-center gap-3">
                                <label className="input flex flex-1 items-center gap-2">
                                    <AiOutlineBarcode className="text-xl" />
                                    <input
                                        type="text"
                                        required
                                        placeholder="Barcode"
                                        name="prod_code"
                                        id='barcode'
                                    />
                                </label>

                                <button
                                    type="button"
                                    onClick={barcodeScan}
                                    className="flex items-center gap-2 rounded-lg border px-4 py-2"
                                >
                                    <IoMdSearch className="text-xl" />
                                    Search
                                </button>
                            </div>

                            <label className="input flex items-center gap-2">
                                <AiOutlineProduct className="text-xl" />
                                <input
                                    type="text"
                                    required
                                    placeholder="Product Name"
                                    name="prod_name"
                                    defaultValue={prodName}
                                />
                            </label>

                            <label className="flex flex-col gap-2">
                                <span className="text-sm font-medium">Category</span>

                                <select
                                    name="cat_id"
                                    className="select w-full"
                                    required
                                    value={prodCategory}
                                    onChange={(e) => setProdCAtegory(e.target.value)}
                                >


                                    <option value="" disabled>
                                        Select a category
                                    </option>

                                    {categories.map((cat) => (
                                        <option
                                            value={cat.Cat_ID}
                                            key={cat.Cat_ID}
                                        >
                                            {cat.Cat_name}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <div className="rounded-lg bg-base-300 p-3">
                                <p className="text-sm opacity-70">Current stock</p>
                                <p className="text-xl font-semibold">{quantity}</p>
                            </div>

                            <label className="flex flex-col gap-2">
                                <span className="flex items-center gap-2 text-sm font-medium">
                                    <MdNumbers className="text-xl" />
                                    New Quantity
                                </span>

                                <input
                                    type="number"
                                    name="quantity"
                                    defaultValue="0"
                                    min="0"
                                    step="1"
                                    required
                                    className="input w-full"
                                />
                            </label>

                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-lg bg-[#C46838] px-4 py-3 font-semibold text-white hover:opacity-90"
                        >
                            {quantity > 0 ? "Update Product" : "Add Product"}
                        </button>
                    </form>
                ) : (
                    <div className="flex flex-col gap-4">
                        {/* Multiple Product Form */}
                        <h3 className="text-lg font-medium">
                            Add Multiple Products
                        </h3>

                        {/* Put your multiple-product form here */}
                        {/* Use a separate form and submit handler if needed. */}
                        <form
                            key="multiple"
                            method="POST"
                            onSubmit={handleMultipleSubmit}
                            className="flex flex-col gap-4"
                        >
                            <input type="hidden" name='formType' value='multiple' />

                            {/* Multiple Product Form */}
                            <div className="flex flex-col gap-4">

                                <div className="flex flex-wrap items-center gap-3">
                                    <label className="input flex flex-1 items-center gap-2">
                                        <AiOutlineBarcode className="text-xl" />
                                        <input
                                            type="text"
                                            required
                                            placeholder="Barcode"
                                            name="prod_code"
                                            id='barcode'
                                        />
                                    </label>

                                    <button
                                        type="button"
                                        onClick={barcodeScan}
                                        className="flex items-center gap-2 rounded-lg border px-4 py-2"
                                    >
                                        <IoMdSearch className="text-xl" />
                                        Search
                                    </button>
                                </div>

                                <label className="input flex items-center gap-2">
                                    <AiOutlineProduct className="text-xl" />
                                    <input
                                        type="text"
                                        required
                                        placeholder="Product Name"
                                        name="prod_name"
                                        defaultValue={prodName}
                                    />
                                </label>

                                <label className="flex flex-col gap-2">
                                    <span className="text-sm font-medium">Category</span>

                                    <select name='cat_id'
                                        required
                                        value={prodCategory}
                                        onChange={(e) => setProdCAtegory(e.target.value)}
                                    >
                                        {category && (
                                            <option >{categoryName}</option>
                                        )}
                                        {categories.map((cat) => (
                                            <option value={cat.Cat_ID}
                                                key={cat.Cat_ID}>
                                                {cat.Cat_name}
                                            </option>))}
                                    </select>
                                </label>

                                <div className="rounded-lg bg-base-300 p-3">
                                    <p className="text-sm opacity-70">Current stock</p>
                                    <p className="text-xl font-semibold">{quantity}</p>
                                </div>

                                <label className="flex flex-col gap-2">
                                    <span className="flex items-center gap-2 text-sm font-medium">
                                        <MdNumbers className="text-xl" />
                                        New Quantity
                                    </span>

                                    <input
                                        type="number"
                                        name="quantity"
                                        defaultValue="0"
                                        min="0"
                                        step="1"
                                        required
                                        className="input w-full"
                                    />
                                </label>

                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-lg bg-[#C46838] px-4 py-3 font-semibold text-white hover:opacity-90"
                            >
                                {quantity > 0 ? "Update Product" : "Add Product"}
                            </button>
                        </form>
                    </div>
                )}

            </div>
            {products.length > 0 && (
                <div className="mt-6 overflow-x-auto rounded-lg border border-white/10">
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
                            {products.map((product, index) => (
                                <tr
                                    key={index}
                                    className="border-t border-white/10 hover:bg-base-200"
                                >
                                    <td className="px-4 py-3">
                                        {product.prod_code}
                                    </td>

                                    <td className="px-4 py-3">
                                        {product.prod_name}
                                    </td>

                                    <td className="px-4 py-3">
                                        {product.cat_id}
                                    </td>

                                    <td className="px-4 py-3">
                                        {product.quantity}
                                    </td>
                                    <td className="px-4 py-3">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setProducts(prev =>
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
                        className="w-full align-middle  rounded-lg bg-[#C46838] px-4 py-3 font-semibold text-white hover:opacity-90"
                        onClick={AddMultipleSuppliedProducts}
                    > Save
                    </button>
                </div>
            )}
        </div>
    )
}
export default Add_products