import { Route, Routes  } from 'react-router-dom'
import Layout from './components/Layout/Latyout'
import ProductsPage from './components/ui/pages/ProductsPage/ProductsPage'
import SetApiToLocal from './services/LocalProductsList'
import { useEffect } from 'react'
function App() {
useEffect(() => {
  SetApiToLocal();
  console.log(JSON.parse(localStorage.getItem('Product')))
}, [])
  return (
    // <Layout>
      <Routes>
        <Route path='/' element={<ProductsPage />} />
      </Routes>
    // </Layout>
  )
}

export default App
