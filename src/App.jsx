import ProductsPage from './components/ui/pages/ProductsPage/ProductsPage'
import { useEffect } from 'react'
import HomePage from './components/ui/pages/HomePage/Homepage'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Latyout'
import ProductDetailsPage from './components/ui/pages/ProductDetails/ProductDetailsPage'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from './core/features/FilterProducts'
import LoginPage from './components/ui/pages/LoginPage/LoginPage'
import AuthProvider from './context/AuthProvider'
import { fetchUser } from './core/features/UserLogin'
import PrivateRoute from './core/PrivateRoute/PrivateRoute'
import AdminPage from './components/ui/pages/AdminPage/AdminPage'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";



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
            <Route path='ProductBuy' element={<ProductBuyPage />} />
          </Route>
          <Route element={<PrivateRoute role="admin" />}>
            <Route path="/admin" element={<AdminPage />} />
          </Route>
          <Route path="/Login" element={<LoginPage />} />
        </Routes>
      </Layout>
    </AuthProvider>
  )
}

export default App
