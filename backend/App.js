import express, { text } from "express";
import cors from 'cors';
import {
    Login, addProductManually, getAllCategories,
    getAll_Products, getAll_Sold_products, getMost_Sold_Categories, getSupplied_products,
    get_Low_Stock_Products, get_Name, get_Sold_Products_Statistics,
    get_Supplied_products_Date_based, getSpecificProduct,
    getSpecificCategory,
    updateStock,
    getSpecificProductFrom_my_table,
    updateProductDetails,
    addSupply,
    getLastSup_id,
    addSuppliedProduct,
    deleteSpecificProduct,
    getLastSal_id,
    addPurchase,
    addSoldProduct,
    get_Profile_data,
    update_Profile_data,
    update_BusinessName,
    getUSersForWeeklyEmail,
    add_existing_product,
    getTodaySalesData,
    get_Sold_Products_Statistics_last7_days,
    get_Sold_Products_Statistics_Date_based,
    getSoldProducts_in_specificPeriod,
    getTotalProducts_number,
    getPreviusSoldUnits,
    getCurrentSoldUnits,
    getTop10Products,
    getTop10SuppliedProducts,
    getSuppliesVSsales,
    update_userMetricsDay_numbers,
    update_lowStockLimit
} from "./database.js";

import jwt from "jsonwebtoken";
import dotenv from "dotenv";

// import transporter from "./EmailService.js";
import resend from './EmailService.js'
import cron from 'node-cron';

// Google cloud vision API Setup
import multer from "multer";
import vision from "@google-cloud/vision";
import { ParseInvoice } from "./InvoiceParser.js";
import { SupplyListAgent } from "./SupplyListAgent.js";
dotenv.config();

const upload = multer();
const credentials = JSON.parse(
    process.env.GOOGLE_CREDENTIALS_JSON
);
const client = new vision.ImageAnnotatorClient({
    credentials,
});

const app = express();

app.use(express.json());
const allowedOrigins = [
    "https://stock-management-app-five.vercel.app",
    "http://localhost:3000"
];

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (e.g. mobile apps, Postman)
        if (!origin) return callback(null, true);

        // Allow exact matches OR Vercel preview URLs for your project
        if (
            allowedOrigins.includes(origin) ||
            /^https:\/\/stock-management-[a-z0-9-]+-ombasiefes-projects\.vercel\.app$/.test(origin)
        ) {
            return callback(null, true);
        }

        return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
}));
(async () => {
    try {
        await transporter.verify();
        console.log("Gmail SMTP connection successful!");
    } catch (error) {
        console.error("Gmail SMTP connection failed:", error.message);
    }
})()

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    console.error("JWT_SECRET is missing in .env");
    process.exit(1);
}


const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer")) {
        return res.status(401).json({ error: "No token provided" });
    }
    const token = authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(403).json({ error: "Invalid token" })
    }
};

app.get('/test-db', async (req, res) => {
    try {
        const result = await getAll_Products(1);
        res.json({
            message: "Backend + DB working !",
            data: result
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: "Database connection failed"
        });
    }

})


app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await Login(username, password);
        if (!user) {
            return res.status(401).json({ error: "Invalid credentials !" });
        }
        const token = jwt.sign(
            { user_id: user.User_id },
            JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login Successful",
            token
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Login error" });
    }
});

//Send email via gmail smtp

const sendWeeklyEmails = async () => {
    console.log("Starting weekly email task...");

    try {
        const users = await getUSersForWeeklyEmail();

        for (const user of users) {
            try {
                // Use the actual user ID property returned by MySQL.
                const low_stock = await get_Low_Stock_Products(
                    user.User_id
                );

                // Send an email only when low-stock products exist.
                if (!low_stock || low_stock.length === 0) {
                    continue;
                }

                // Generate one HTML row per product.
                const low_stock_products_rows = low_stock.map((prod) => `
                    <tr>
                        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">
                            ${prod.Prod_code ?? ""}
                        </td>
                        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">
                            ${prod.Prod_name ?? ""}
                        </td>
                        <td style="padding: 12px; text-align: center; color: #dc2626; font-weight: bold; border-bottom: 1px solid #e5e7eb;">
                            ${prod.Quantity ?? 0}
                        </td>
                        <td style="padding: 12px; border-bottom: 1px solid #e5e7eb;">
                            ${prod.Category ?? ""}
                        </td>
                    </tr>
                `).join("");

                // await transporter.sendMail({
                await resend.emails.send({
                    from: "Smartventory <onboarding@resend.dev>",
                    to: [user.email],
                    subject: "Your Weekly Stock Management Report",

                    html: `
                        <div style="font-family: Arial, sans-serif;
                                    max-width: 650px; margin: auto;
                                    color: #1f2937;">

                            <h2 style="color: #f97316;">
                                Weekly Stock Report
                            </h2>
<div style="text-align: center; padding: 20px 0;">
    <img
        src="https://stock-management-app-five.vercel.app/Smartventory_Logo.png"
        alt="Smartventory Logo"
        width="150"
        style="display: block; margin: auto; max-width: 150px;"
    />
</div>
                            <p>Good morning ${user.Username ?? "there"},</p>

                            <p>
                                The following products are running low
                                on stock and may need replenishment.
                            </p>

                            <table style="width: 100%;
                                          border-collapse: collapse;
                                          font-size: 14px;">

                                <thead>
                                    <tr style="background-color: #fff7ed;">
                                        <th style="padding: 12px; text-align: left;">
                                            Product Code
                                        </th>
                                        <th style="padding: 12px; text-align: left;">
                                            Product Name
                                        </th>
                                        <th style="padding: 12px; text-align: center;">
                                            Current Stock
                                        </th>
                                        <th style="padding: 12px; text-align: left;">
                                            Category
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    ${low_stock_products_rows}
                                </tbody>

                            </table>

                            <p style="margin-top: 24px;">
                                Please review your stock and prepare
                                your supply list.
                            </p>

                            <p>
                                Best regards,<br />
                                Stock Management App
                            </p>
                        </div>
                    `
                });

                console.log(
                    `Weekly report sent to ${user.email}`
                );

            } catch (err) {
                console.error(
                    `Error processing weekly email for ${user.email}:`,
                    err.message
                );
            }
        }

        console.log("Weekly email task completed.");

    } catch (err) {
        console.error(
            "Error retrieving users for weekly reports:",
            err.message
        );
    }
};
//Automatic weekly report sending every Monday at 09:00 
cron.schedule(
    "0 9 * * 1",
    async () => {
        await sendWeeklyEmails();
    },
    {
        timezone: "Europe/Athens"
    }
);
console.log("Weekly email cron job registered.");

//sendWeeklyEmails();

//Get all products from Table Products 
app.get('/products', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    try {
        const days = await get_Profile_data(user);

        console.log("Profile_DATA:", days);
        const products = await getAll_Products(days[0].Metrics_day_number, user);
        res.json(products);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database Error fetching all products !' });
    }
});
//sold products
app.get('/sold_products', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    try {
        const sold_products = await getAll_Sold_products(user);
        res.json(sold_products);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database Error feching sold products !' });
    }
});
app.get('/sold_products_date_based/:from_date/:to_date', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    const { from_date, to_date } = req.params;
    try {
        const sold_products_date_based = await get_Sold_Products_Statistics_Date_based(user, from_date, to_date);
        res.json(sold_products_date_based);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching data');
    }
});

app.get('/most_sold_categories', verifyToken, async (req, res) => {
    try {
        const user = req.user.user_id;
        const most_sold_categories = await getMost_Sold_Categories(user);
        res.json(most_sold_categories);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching most sold categories');
    }
});
//supplied products
app.get('/supplied_products', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    try {
        const supplied_products = await getSupplied_products(user);
        res.json(supplied_products);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching data_supplied_products');
    }
});

app.get('/supplied_products_date_based/:from_date/:to_date', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    const { from_date, to_date } = req.params;
    try {
        const supplied_products_date_based = await get_Supplied_products_Date_based(from_date, to_date, user);
        res.json(supplied_products_date_based);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching data Supplied_products_date_based');
    }
});

/*app.get('/sold_products_date_category_based/:from_date/:to_date/:category', async (req, res) => {
    const { from_date, to_date, category } = req.params;
    try {
        const sold_products_date_category_based = await get_Sold_products_Date_Category_based(from_date, to_date, category);
        res.json(sold_products_date_category_based);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching data');
    }
});*/

app.get(['/profile', '/profile/'], verifyToken, async (req, res) => {
    const user = req.user.user_id;

    try {
        const name = await get_Name(user);
        res.json({ name });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database Error fetching user name !' });
    }
});

app.get('/profile_data', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    try {
        const profile_data = await get_Profile_data(user);
        res.json(profile_data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database Error fetching profile data !' });
    }
})

app.patch('/profile/update-data', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    const { username, email } = req.body;
    try {
        const newProfileData = await update_Profile_data(username, email, user)
        return res.status(201).json({
            message: "User account details updated successfully !",
        });
    } catch (err) {
        console.error("An error occured while updating user account data !", err);
    }
})
app.patch('/update-business_name', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    const { business_name } = req.body;
    try {
        const newBusiness_name = await update_BusinessName(business_name, user)
        return res.status(201).json({
            message: "Business name updated successfully !",
        });
    } catch (err) {
        console.error("An error occured while updating Business name !", err);
    }
})
app.patch('/update-metrics-day-number', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    const { metrics_day } = req.body;
    try {
        const newMetrics_day_number = await update_userMetricsDay_numbers(metrics_day, user)
        return res.status(201).json({
            message: "Metrics day updated successfully !",
        });
    } catch (err) {
        console.error("An error occured while updating Metrics day !", err);
    }
})
app.patch('/update-low-stock-limit', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    const { limit } = req.body;
    try {
        const newLimit = await update_lowStockLimit(limit, user)
        return res.status(201).json({
            message: "Low stock limit updated successfully !",
        });
    } catch (err) {
        console.error("An error occured while updating low stock limit !", err);
    }
})


app.get('/low_stock_products', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    try {
        const user_data = await get_Profile_data(user);
        const limit = user_data[0].Low_stock_prod_limit
        console.log("limit:", limit)
        const low_stock_products = await get_Low_Stock_Products(limit, user);
        res.json(low_stock_products);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database Error fetching Low Stock Products !" });
    }
})

app.get('/sold_products_statistics/last-7days', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    try {
        const sold_products_statistics = await get_Sold_Products_Statistics_last7_days(user);
        res.json(sold_products_statistics);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database Error fetching Sold_products Statistics !" });
    }
})
app.get('/sold_products_statistics/all_sales', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    try {
        const sold_products_statistics = await get_Sold_Products_Statistics(user);
        res.json(sold_products_statistics);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database Error fetching Sold_products Statistics !" });
    }
})
app.get('/sold_products_statistics/:from/:to', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    const { from } = req.params;
    const { to } = req.params;
    try {
        const sold_products_statistics = await get_Sold_Products_Statistics_Date_based(user, from, to);
        res.json(sold_products_statistics);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database Error fetching Sold_products Statistics !" });
    }
})

app.get('/categories', verifyToken, async (req, res) => {
    try {
        const categories = await getAllCategories();
        //console.log("try is running")
        res.json(categories);
    }
    catch (err) {
        console.error(err)
        res.status(500).json({ error: "Database Error fetching Categories !" });
    }
})


app.post('/dashboard/new_prod', verifyToken, async (req, res) => {
    const { prod_code, prod_name, cat_id, quantity } = req.body;
    const user = req.user.user_id;
    console.log(prod_code, prod_name, cat_id, quantity)
    try {

        const product = await addProductManually(prod_code, prod_name, cat_id, quantity, user);
        console.log(req.headers.authorization);

        return res.status(201).json({
            message: "Product added successfully",
            product,
        });

    } catch (err) {
        console.error("An error occured while adding new product", err);
    }
})

app.post('/dashboard/new_existing_prod', verifyToken, async (req, res) => {
    const { prod_code, quantity, category } = req.body;
    const user = req.user.user_id;
    try {
        const new_existing_prod = await add_existing_product(prod_code, quantity, category, user);
        return res.status(201).json({
            message: "Existing product added successfully",
            new_existing_prod
        })
    } catch (err) {
        console.error('An error occured while adding new_existing product into user product table !', err)
    }
})

app.get('/dashboard/product/:prod_code', verifyToken, async (req, res) => {
    const { prod_code } = req.params;
    const user = req.user.user_id;

    var product;
    try {
        product = await getSpecificProductFrom_my_table(prod_code, user);
        if (product) {
            console.log("my product is:", product)
            return res.json(product);
        } else {
            product = await getSpecificProduct(prod_code);
            return res.json(product);
        }
    } catch (err) {
        console.log("Error specific product getting", err);
    }
})

app.get('/dashboard/category/:cat_id', verifyToken, async (req, res) => {
    const { cat_id } = req.params;
    try {
        const category = await getSpecificCategory(cat_id);
        return res.json(category);
    } catch (err) {
        console.error("Error specific category getting", err);
        return res.status(500).json({ error: "Database error fetching specific category" });
    }
})

app.patch('/dashboard/product/:prod_code', verifyToken, async (req, res) => {
    const { prod_code } = req.params;
    const user = req.user.user_id;
    const { quantity } = req.body;
    try {
        const newStock = await updateStock(quantity, prod_code, user)
        return res.status(201).json({
            message: "Product quantity updated successfully !",
        });
    } catch (err) {
        console.error("An error occured while updating product quantity !", err);
    }
})

app.put('/dashboard/product/edit-product/:prod_code', verifyToken, async (req, res) => {
    const { prod_code } = req.params;
    const user = req.user.user_id;
    const { custom_name, quantity } = req.body;
    try {
        const newProd_details = await updateProductDetails(custom_name, quantity, prod_code)
        return res.status(201).json({
            message: "Product details updated successfully !",
        })
    } catch (err) {
        console.error("An error while editing the product.", err)
    }
})

app.delete('/dashboard/product/delete-product/:prod_code', verifyToken, async (req, res) => {
    const { prod_code } = req.params;
    const user = req.user.user_id;
    try {
        await deleteSpecificProduct(user, prod_code);
        return res.status(201).json({
            message: "Product deleted successfully !"
        })
    } catch (err) {
        console.error('An error occured while deleting the product.', err);
    }
})
//GOOGLE OCR 
app.post("/api/google-ocr",
    verifyToken, upload.single("image"),
    async (req, res) => {
        const user = req.user.user_id;

        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    error: "No image uploaded"
                });
            }

            const [result] = await client.documentTextDetection({
                image: {
                    content: req.file.buffer,
                },
            });

            const extractedText = result.fullTextAnnotation?.text || "";

            const categories = await getAllCategories();
            // Call your function and await its result
            const parsedData = await ParseInvoice({ text: extractedText, availableCategories: categories });
            console.log("Parse_result:", parsedData);

            const products = parsedData.items;
            console.log("Products extracted from OCR:", products)
            const finalProducts = [];

            for (const prod of products) {
                console.log(prod.barcode)
                const myDBproducts = await getSpecificProductFrom_my_table(prod.barcode, user);

                const myProductData = myDBproducts?.data || myDBproducts;
                console.log("myProductData:", myProductData)

                if (myProductData && myProductData.quantity > 0) {
                    finalProducts.push({
                        barcode: prod.barcode,
                        product_name: myProductData.prod_name,
                        category: myProductData.category,
                        current_quantity: myProductData.quantity,
                        new_quantity: prod.quantity
                    });
                } else {
                    const productData = await getSpecificProduct(prod.barcode);
                    if (productData) {
                        finalProducts.push({
                            barcode: prod.barcode,
                            product_name: productData.prod_name || productData.Prod_name,
                            category: productData.category,
                            current_quantity: productData.quantity || 0,
                            new_quantity: prod.quantity
                        });
                    } else {
                        finalProducts.push({
                            barcode: prod.barcode,
                            product_name: prod.description || prod.prod_name, // fallback to Gemini's description field
                            category: prod.matched_category || prod.category,
                            current_quantity: 0,
                            category_id: prod.category_id,
                            new_quantity: prod.quantity
                        });
                    }
                }
            }


            // Send the structured JSON data back to the client instead of just raw text
            res.json({
                success: true,
                raw_text: extractedText,
                data: finalProducts
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }
)

app.get("/vision-test", async (req, res) => {
    res.json({
        googleCredentialsIsLoaded:
            !!process.env.GOOGLE_APPLICATION_CREDENTIALS,
    });
});

app.post('/supplied_products/new-supply', verifyToken, async (req, res) => {
    const { sup_date } = req.body;
    const user = req.user.user_id;
    console.log(sup_date)
    try {

        const supply = await addSupply(user, sup_date);

        return res.status(201).json({
            message: "New Supply added successfully",
            supply,
        });

    } catch (err) {
        console.error("An error occured while adding new supply", err);
    }
})
app.post('/supplied_products/new-supplied-product', verifyToken, async (req, res) => {
    const { prod_code, quantity } = req.body;
    const user = req.user.user_id;
    const sup_id = await getLastSup_id();
    try {
        if (sup_id > 0) {
            const supplied_product = await addSuppliedProduct(user, prod_code, sup_id, quantity)

            return res.status(201).json({
                message: "New Supplied product added successfully",
                supplied_product,
            });
        }
    } catch (err) {
        console.error('An error occured while adding supplied product', err);
    }
})
//Add sales and sold products
app.post('/sold_products/new-purchase', verifyToken, async (req, res) => {
    const { sal_date } = req.body;
    const user = req.user.user_id;
    console.log(sal_date)
    try {

        const purchase = await addPurchase(user, sal_date);

        return res.status(201).json({
            message: "New Supply added successfully",
            purchase,
        });

    } catch (err) {
        console.error("An error occured while adding new purchase", err);
    }
})
app.post('/sold_products/new-sold-product', verifyToken, async (req, res) => {
    const { prod_code, quantity } = req.body;
    const user = req.user.user_id;
    const sal_id = await getLastSal_id();
    try {
        if (sal_id > 0) {
            const sold_product = await addSoldProduct(user, prod_code, sal_id, quantity)

            return res.status(201).json({
                message: "New Sold product added successfully",
                sold_product,
            });
        }
    } catch (err) {
        console.error('An error occured while adding Sold product', err);
    }
})
//Analytics page Statistics 
app.get('/analytics/statistics/today-sales-data/:today_date', verifyToken, async (req, res) => {
    const { today_date } = req.params;
    const user = req.user.user_id
    try {
        const today_data = await getTodaySalesData(user, today_date)
        return res.status(201).json({
            message: "Today Sales datafetched successfully",
            today_data
        });
    } catch (err) {
        console.error('An error occured while getting Today Sales data', err);
    }
})
//ANALYTICS PAGE Consumption Activity metric
app.get('/analytics/statistics/consumption-activity', verifyToken, async (req, res) => {
    const user = req.user.user_id
    try {
        const profileData = await get_Profile_data(user);
        const period = profileData[0].Metrics_day_number;
        console.log("period", period)
        const number_of_products_with_sales = await getSoldProducts_in_specificPeriod(user, period)
        console.log("Number of products with at least one sale during this period", number_of_products_with_sales.length);
        const total_prod = await getTotalProducts_number(user);
        console.log("total_prod_num", total_prod.Total_products_number);
        const consumption_activity =
            total_prod.Total_products_number > 0
                ? Number((
                    (number_of_products_with_sales.length /
                        total_prod.Total_products_number) * 100
                ).toFixed(2))
                : 0;
        return res.json({
            consumption_activity,
            number_of_products_with_sales: number_of_products_with_sales.length,
            total_products: total_prod.Total_products_number,
            period
        });
    } catch (err) {
        console.error('An error occurred while calculating consumption activity:', err);
        return res.status(500).json({
            error: 'Consumption activity could not be calculated.'
        });
    }
})
//ANALYTICS PAGE Inventory Coverage metric
app.get('/analytics/statistics/inventory-coverage', verifyToken, async (req, res) => {
    const user = req.user.user_id
    try {
        const profileData = await get_Profile_data(user);
        const period = profileData[0].Metrics_day_number;
        console.log("period", period);

        const product_data = await getAll_Products(period, user);
        const products = product_data.filter(
            prod => Math.round(prod.Days_Remaining) >= period
        );
        const with_safe_stock = products.length;
        console.log('with safe stock', with_safe_stock)
        const InventoryCoverage =
            product_data.length > 0
                ? Number((
                    (with_safe_stock /
                        product_data.length) * 100
                ).toFixed(2))
                : 0;


        return res.json({
            InventoryCoverage,
            with_safe_stock,
            total_products: product_data.length,
            period
        });
    } catch (err) {
        console.error('An error occurred while calculating Inventory Coverage:', err);
        return res.status(500).json({
            error: 'Inventory Coverage could not be calculated.'
        });
    }
})

//ANALYTICS PAGE Sales_Growth metric
app.get('/analytics/statistics/sales-growth', verifyToken, async (req, res) => {
    const user = req.user.user_id
    try {
        const profileData = await get_Profile_data(user);
        const period = profileData[0].Metrics_day_number;
        console.log("period", period);

        const previous_product = await getPreviusSoldUnits(period, user);
        console.log("previous product", previous_product.Prev_Sold_units)
        const current_products = await getCurrentSoldUnits(period, user)
        console.log("current products", current_products.Current_Sold_units)

        const sales_growth = ((Number(current_products.Current_Sold_units) - Number(previous_product.Prev_Sold_units)) / Number(previous_product.Prev_Sold_units)) * 100
        console.log("Sales Growth:", Number(sales_growth));
        return res.json({
            sales_growth,
            period
        });
    } catch (err) {
        console.error('An error occurred while calculating Sales Growth:', err);
        return res.status(500).json({
            error: 'Sales growth could not be calculated.'
        });
    }
})
//ANALYTICS top10 products
app.get('/analytics/statistics/top10-products', verifyToken, async (req, res) => {
    const user = req.user.user_id
    try {
        const profileData = await get_Profile_data(user);
        const period = profileData[0].Metrics_day_number;
        console.log("period", period);
        const topProducts = await getTop10Products(period, user)
        return res.json({
            topProducts,
            period
        });
    } catch (err) {
        console.error('An error occurred while fetching top10 products', err);
        return res.status(500).json({
            error: 'Top 10 products could not be fetched.'
        });
    }
})
//ANALYTICS top10 Supplied products
app.get('/analytics/statistics/top10-supplied-products', verifyToken, async (req, res) => {
    const user = req.user.user_id
    try {
        const profileData = await get_Profile_data(user);
        const period = profileData[0].Metrics_day_number;
        console.log("period", period);
        const topSuppliedProducts = await getTop10SuppliedProducts(period, user)
        return res.json({
            topSuppliedProducts,
            period
        });
    } catch (err) {
        console.error('An error occurred while fetching top10 products', err);
        return res.status(500).json({
            error: 'Top 10 products could not be fetched.'
        });
    }
})
//ANALYTICS Supplies VS Sales monthly
app.get('/analytics/statistics/supplies-vs-sales', verifyToken, async (req, res) => {
    const user = req.user.user_id
    try {
        const SuppliesVSsales = await getSuppliesVSsales(user, user)
        return res.json({
            SuppliesVSsales
        });
    } catch (err) {
        console.error('An error occurred while fetching supplies vs Sales', err);
        return res.status(500).json({
            error: 'Supplies vs Sales could not be fetched.'
        });
    }
})
//AI supplyList Generator (Agent)
app.post('/ai/supply-list-generator/:supply_period', verifyToken, async (req, res) => {
    try {
        const user = req.user.user_id
        const { supply_period } = req.params;
        const profileData = await get_Profile_data(user);
        const period = profileData[0].Metrics_day_number;
        console.log("period", period);
        const prvious_period_sold_units = await getPreviusSoldUnits(period, user);
        const top_10_sold_products = await getTop10Products(period, user);
        const most_sold_categories = await getMost_Sold_Categories(user);
        const sold_products_statistics = await get_Sold_Products_Statistics(user);
        const supplied_products_list = await getSupplied_products(user);

        const supply_list = await SupplyListAgent({
            supply_period, previous_sold_units: prvious_period_sold_units,
            top_10_products_in_sales: top_10_sold_products, most_sold_categories,
            sold_products_statistics, supplied_products: supplied_products_list
        })

        res.json({
            success: true,
            data: supply_list
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
})




export default app;