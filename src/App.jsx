import { useState } from 'react'
import { Route, Routes  } from 'react-router-dom'
import Layout from './components/Layout/Latyout'
import ProductsPage from './components/ui/pages/ProductsPage/ProductsPage'

function App() {

  return (
    // <Layout>
      <Routes>
        <Route path='/' element={<ProductsPage />} />
      </Routes>
    // </Layout>
  )
}

export default App
