import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Latyout'
import ProductsPage from './components/ui/pages/ProductsPage/ProductsPage'
import SetApiToLocal from './services/LocalProductsList'
import { useEffect } from 'react'

import HomePage from './components/ui/pages/HomePage/Homepage'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Latyout'
import ProductsPage from './components/ui/pages/ProductsPage/ProductsPage'


function App() {

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path='/productpage' element={<ProductsPage />} />
      </Routes>
    </Layout>
  )
}

export default App
