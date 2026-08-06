import express, { text } from "express";
import cors from 'cors';
import { Login, addProductManually, getAllCategories, getAll_Products, getAll_Sold_products, getMost_Sold_Categories, getSupplied_products, get_Low_Stock_Products, get_Name, get_Sold_Products_Statistics, get_Sold_products_Date_based, get_Supplied_products_Date_based } from "./database.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
// Google cloud vision API Setup
import multer from "multer";
import vision from "@google-cloud/vision";

dotenv.config();

// const upload = multer();
// const credentials = JSON.parse(
//     process.env.GOOGLE_APPLICATION_CREDENTIALS
// );
// const client = new vision.ImageAnnotatorClient({
//     credentials,
// });

const app = express();
app.use(express.json());
app.use(cors({
    origin: ["https://stock-management-app-five.vercel.app",
        "http://localhost:3000"
    ],
    credentials: true
}));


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

//Get all products from Table Products 
app.get('/products', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    try {
        const products = await getAll_Products(user);
        res.json(products);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database Error fetching all products !' });
    }
});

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
        const sold_products_date_based = await get_Sold_products_Date_based(from_date, to_date, user);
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

app.get('/low_stock_products', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    try {
        const low_stock_products = await get_Low_Stock_Products(user);
        res.json(low_stock_products);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database Error fetching Low Stock Products !" });
    }
})

app.get('/sold_products_statistics', verifyToken, async (req, res) => {
    const user = req.user.user_id;
    try {
        const sold_products_statistics = await get_Sold_Products_Statistics(user);
        res.json(sold_products_statistics);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database Error fetching Sold_products Statistics !" });
    }
})

app.get('/categories', verifyToken, async (req, res) => {
    try {
        const categories = await getAllCategories();
        console.log("try is running")
        res.json(categories);
    }
    catch (err) {
        console.error(err)
        res.status(500).json({ error: "Database Error fetching Categories !" });
    }
})

app.post('/dashboard/new_prod', async (req, res) => {
    const { prod_code, prod_name, cat_id, quantity } = req.body;
    console.log(prod_code, prod_name, cat_id, quantity)
    try {

        const product = await addProductManually(prod_code, prod_name, cat_id, quantity);

        if (!product) {
            return res.status(401).json({ error: "Product could not be added!" });
        }

        return res.status(201).json({
            message: "Product added successfully",
            product,
        });
    } catch (err) {
        console.error("An error occured while adding new product", err);
    }
})

// app.post("/api/google-ocr",
//     verifyToken, upload.single("image"),
//     async (req, res) => {
//         try {
//             const [result] = await client.documentTextDetection({
//                 image: {
//                     content: req.file.buffer,
//                 },
//             });
//             const extractedText = result.fullTextAnnotation?.text || "";
//             res.json({ success: true, text: extractedText });
//         } catch (error) {
//             console.error(error);
//             res.status(500).json({
//                 success: false,
//                 error: error.message
//             });
//         }
//     }
// )

// app.get("/vision-test", async (req, res) => {
//     res.json({
//         googleCredentialsIsLoaded:
//             !!process.env.GOOGLE_APPLICATION_CREDENTIALS,
//     });
// });

export default app;