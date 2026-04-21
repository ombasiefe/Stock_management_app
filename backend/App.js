import express from "express";
import cors from 'cors';
import { Login, getAll_Products, getAll_Sold_products, getMost_Sold_Categories, getSupplied_products, get_Low_Stock_Products, get_Name, get_Sold_Products_Statistics, get_Sold_products_Date_based, get_Supplied_products_Date_based } from "./database.js";
import session from "express-session";

const app = express();
app.use(express.json());
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use(session({
    secret: 'secret_user_id',
    resave: false,
    saveUninitialized: false
}));
app.use((req, res, next) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    next();
});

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

app.post('/login/:username/:password', async (req, res) => {
    const { username, password } = req.params;
    try {
        const user = await Login(username, password);
        req.session.user_id = user.User_id;
        console.log("Session saved user_id=", req.session.user_id)
        res.json({ user });
    } catch (err) {
        console.error(err);
        res.status(500).json({ user: null });
    }
});
//Get all products from Table Products 
app.get('/products/', async (req, res) => {
    const user = req.session.user_id;
    if (!user) {
        return res.status(401).json({ error: 'Nothing authenticated' });
    }
    try {
        const products = await getAll_Products(user);
        res.json(products);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database Error fetching all products !' });
    }
});

app.get('/sold_products', async (req, res) => {
    const user = req.session.user_id;
    if (!user) {
        return res.status(401).json({ error: 'Nothing authenticated' });
    }
    try {
        const sold_products = await getAll_Sold_products(user);
        res.send(sold_products);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database Error feching sold products !' });
    }
});
app.get('/sold_products_date_based/:from_date/:to_date', async (req, res) => {
    const user = req.session.user_id;
    const { from_date, to_date } = req.params;
    try {
        const sold_products_date_based = await get_Sold_products_Date_based(from_date, to_date, user);
        res.json(sold_products_date_based);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching data');
    }
});

app.get('/most_sold_categories', async (req, res) => {
    const user = req.session.user_id;
    const most_sold_categories = await getMost_Sold_Categories(user);
    res.send(most_sold_categories);
});

app.get('/supplied_products', async (req, res) => {
    const user = req.session.user_id;
    try {
        const supplied_products = await getSupplied_products(user);
        res.json(supplied_products);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching data_supplied_products');
    }
});

app.get('/supplied_products_date_based/:from_date/:to_date', async (req, res) => {
    const user = req.session.user_id;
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

app.get(['/profile', '/profile/'], async (req, res) => {
    const user = req.session.user_id;
    console.log("Session in /profile:", req.session)
    if (!user) {
        return res.status(401).json({ error: 'Nothing authenticated' });
    }
    try {
        const name = await get_Name(user);
        res.json({ name });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database Error fetching user name !' });
    }
});

app.get('/low_stock_products', async (req, res) => {
    const user = req.session.user_id;
    try {
        const low_stock_products = await get_Low_Stock_Products(user);
        res.json(low_stock_products);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database Error fetching Low Stock Products !" });
    }
})

app.get('/sold_products_statistics', async (req, res) => {
    const user = req.session.user_id;
    try {
        const sold_products_statistics = await get_Sold_Products_Statistics(user);
        res.json(sold_products_statistics);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Database Error fetching Sold_products Statistics !" });
    }
})

export default app;