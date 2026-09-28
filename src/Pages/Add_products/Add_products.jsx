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

    // const [tot_quantity, setTot_quantity] = useState(0);
    // const [isActive, setIsActive] = useState(null);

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
    function apiCall() {
        try {
            const formData = new FormData();
            formData.append("image", image)

            const token = localStorage.getItem("token")

            const res = axios.post(`${API_URL}/api/google-ocr`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        "Authorization": `Bearer ${token}`
                    }
                }
            );
            console.log(res.data)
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

            } else {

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

                setProdName(res.data.Prod_name || res.data.prod_name)
                console.log("product Name :", res.data.Prod_name)
                setQuantity(res.data.quantity)

                const categoryRes = await axios.get(`${API_URL}/dashboard/category/${res.data.Category}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )
                console.log(categoryRes.data)
                setCategory(categoryRes.data)
                setCategoryName(categoryRes.Cat_name)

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

    return (
        <div className='flex flex-col gap-4'>
            <h1 className='text-2xl'>Add products </h1>
            <div className='flex gap-4 '>
                <input type="file" className="file-input bg-[#C46838]"
                    id="selected_file" onChange={handleOCR} />
                <button
                    className='bg-white p-2 text-lg text-black rounded-md'
                    onClick={apiCall}>Send</button>
                <img src={preview} />
            </div>
            <div className='flex-col justify-center gap-2 flex-wrap'>
                <h2 className='text-lg'>Add Product Manually</h2>
                <form method='POST' onSubmit={handleSubmit}>
                    <div className='border p-1  '>
                        <div className='flex flex-col gap-2 flex-wrap '>
                            <div className='flex gap-4 items-center'>
                                <label className="input flex items-center gap-2" >
                                    <span><AiOutlineBarcode className='text-xl ' /></span>
                                    <input type="text" required placeholder="Barcode" name='prod_code' id='barcode' />
                                </label>
                                <button className='flex items-center p-2 border border-white rounded-md'
                                    type='button'
                                    onClick={barcodeScan}>
                                    <IoMdSearch className='text-2xl' /> Search
                                </button>
                                <button type='reset'>Reset</button>
                            </div>
                            <label className="input flex items-center gap-2" >
                                <span><AiOutlineProduct className='text-xl ' /></span>

                                <input type="text" required placeholder="Product Name" name='prod_name' defaultValue={prodName} />
                            </label>
                            <label className="select">
                                <span className="label">Category:</span>

                                <select name='cat_id'>
                                    {category && (
                                        <option >{categoryName}</option>
                                    )}
                                    {categories.map((cat) => (
                                        <option value={cat.Cat_ID} key={cat.Cat_ID}>{cat.Cat_name}</option>
                                    ))}
                                </select>


                            </label>
                        </div>
                        <p>Current stock:{quantity}</p>

                        <label className='flex input items-center gap-2 '>New Quantity
                            <span><MdNumbers className='text-xl' />
                            </span>
                            <input type="number" name="quantity" defaultValue='0' min='0' step='1' required />
                        </label>
                        {quantity > 0 ? (
                            <button type="submit" >Update</button>

                        ) : (<button type="submit" >Add Product</button>
                        )}

                    </div>
                </form>

                {/* <input type="text" placeholder='search with barcode' id='barcode' />
                <button onClick={barcodeScan}>Search</button>

                <p>The productName: {prodName} and category:{categoryName}</p> */}
            </div>
        </div >
    )
}
export default Add_products