import './App.css';
import LoginPage from './Pages/LoginPage';
import Dashboard from './Components/Dashboard';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import All_Products from './Pages/View_Products/All_Products';
import Home from './Pages/Home';
import Sold_Products from './Pages/Sold_products/Sold_Products';
import Supplied_Products from './Pages/Supplied_Products/Supplied_Products';
import Sales_Statistics from './Pages/Statistics/Sales_Statistics';
import { useEffect } from 'react';

function App() {

  return (

    <BrowserRouter>
      <Routes>
        {/* <Route path='/' element={<LoginPage />} /> */}
        <Route path='/' element={<Dashboard />} />
        <Route path='/my-dashboard' element={<Dashboard />} >
          <Route index element={<Home />} />    //Default component
          <Route path='products' element={<All_Products />} />
          <Route path='sold_products' element={<Sold_Products />} />
          <Route path='supplied_products' element={<Supplied_Products />} />
          <Route path='statistics' element={<Sales_Statistics />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
