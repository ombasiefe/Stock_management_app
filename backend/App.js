import express from "express";
import cors from 'cors';
import { Login, getAll_Products, getAll_Sold_products, getMost_Sold_Categories, getSupplied_products, get_Sold_products_Date_based, get_Supplied_products_Date_based } from "./database.js";
import session from "express-session";

const app = express();
app.use(express.json());
app.use(cors({
    origin: "http://localhost:3000",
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


app.get('/login/:username/:password', async (req, res) => {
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
    const most_sold_categories = await getMost_Sold_Categories();
    res.send(most_sold_categories);
});

app.get('/supplied_products', async (req, res) => {
    const user = req.session.user_id;
    try {
        const supplied_products = await getSupplied_products(user);
        res.json(supplied_products);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching data');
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
        res.status(500).send('Error fetching data');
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

app.listen(8080, () => {
    console.log('Server is running on port 8080');
})