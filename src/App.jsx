
import { Route, Routes } from 'react-router'
import Layout from './components/Layout/Latyout'
import HomePage from './components/ui/pages/HomePage/Homepage'

function App() {

  return (
    <Layout>
      <Routes>
        <Route  path="/" element={<HomePage/>} />
      </Routes>
    </Layout>
  )
}

export default App
