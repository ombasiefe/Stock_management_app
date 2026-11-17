import LoginPage from './Pages/LoginPage';
import "./App.css"
import Dashboard from './Components/Dashboard';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import All_Products from './Pages/View_Products/All_Products';
import Home from './Pages/Home';
import Sold_Products from './Pages/Sold_products/Sold_Products';
import Supplied_Products from './Pages/Supplied_Products/Supplied_Products';
import AnalyticsPage from './Pages/AnalyticsPage/AnalyticsPage';
import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Low_Stock_Page from './Pages/Low_Stock_Products/Low_Stock_Page';
import Add_products from './Pages/Add_products/Add_products';
import Edit_This_Product from './Pages/Edit_This_Product';
import Add_purchase from './Pages/Add_purchase';
import Settings from './Components/Settings';
import Ai_Supply_List from './Pages/Ai_Supply_List';
function App() {

  return (

    <BrowserRouter>
      <Toaster position='top-center' />
      <Routes>
        <Route path='/' element={<LoginPage />} />
        {/* <Route path='/' element={<Dashboard />} /> */}
        {/* Parent Route */}
        <Route path='/my-dashboard' element={<Dashboard />}>
          {/* Index means this loads when the URL is exactly "/my-dashboard" */}
          <Route index element={<Home />} />

          {/* These will load at "/my-dashboard/products", etc. */}
          <Route path='products' element={<All_Products />} />
          <Route path='sold_products' element={<Sold_Products />} />
          <Route path='supplied_products' element={<Supplied_Products />} />
          <Route path='analytics' element={<AnalyticsPage />} />
          <Route path='low_stock_products' element={<Low_Stock_Page />} />
          <Route path='add_products' element={<Add_products />} />
          <Route path='add_purchase' element={<Add_purchase />} />
          <Route path='edit_product/:prod_code' element={<Edit_This_Product />} />
          <Route path='settings' element={<Settings />} />
          <Route path='ai_supply_list' element={<Ai_Supply_List />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
