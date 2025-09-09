import ProductsPage from './components/ui/pages/ProductsPage/ProductsPage'
import SetApiToLocal from './services/LocalProductsList'
import { useEffect } from 'react'
import HomePage from './components/ui/pages/HomePage/Homepage'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Latyout'
import ProductDetailsPage from './components/ui/pages/ProductDetails/ProductDetailsPage'
import { useDispatch } from 'react-redux'
import { fetchProducts } from './core/features/FilterProducts'
import ProductBuyPage from './components/ui/pages/ProductBuy/ProductBuyPage'

import LoginPage from './components/ui/pages/LoginPage/LoginPage'



function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts())
  }, [])


  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path='/productpage' element={<ProductsPage />} />
        <Route path='/ProductDetails/:id' element={<ProductDetailsPage />} />
        <Route path='/ProductBuy' element={<ProductBuyPage/>} />
        <Route path='/Login' element={<LoginPage />} />
      </Routes>
    </Layout>
  )
}

export default App
