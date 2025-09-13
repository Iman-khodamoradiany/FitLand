import ProductsPage from './components/ui/pages/ProductsPage/ProductsPage'
import SetApiToLocal from './services/LocalProductsList'
import { useEffect } from 'react'
import HomePage from './components/ui/pages/HomePage/Homepage'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Latyout'
import ProductDetailsPage from './components/ui/pages/ProductDetails/ProductDetailsPage'
<<<<<<< HEAD
import { useDispatch } from 'react-redux'
=======

import { useDispatch, useSelector } from 'react-redux'
>>>>>>> 6a2aa0a7210ef7f85d96b7d84603888c0c9c76ae
import { fetchProducts } from './core/features/FilterProducts'
import ProductBuyPage from './components/ui/pages/ProductBuy/ProductBuyPage'

import LoginPage from './components/ui/pages/LoginPage/LoginPage'
import AuthProvider from './context/AuthProvider'
import { fetchUser } from './core/features/UserLogin'
import PrivateRoute from './core/PrivateRoute/PrivateRoute'



function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts())
    dispatch(fetchUser())
  }, [])

  const state = useSelector((state) => state.Users.User)
  console.log(state)

  return (

    <AuthProvider>
      <Layout>
        <Routes>  
          <Route element={<PrivateRoute />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/productpage" element={<ProductsPage />} />
            <Route path="/ProductDetails/:id" element={<ProductDetailsPage />} />
          </Route>

          <Route element={<PrivateRoute role="admin" />}>
            <Route path="/admin" element={<h1>Admin Page</h1>} />
          </Route>

          <Route path="/Login" element={<LoginPage />} />
        </Routes>
      </Layout>
    </AuthProvider>
  )
}

export default App
