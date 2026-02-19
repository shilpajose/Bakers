import { Routes, Route } from 'react-router-dom'
import './App.css'
import Footer from './Components/Footer'
import Header from './Components/Header'
import ProductListingPage from './Pages/ProductListingPage'
import ProductDescriptionPage from './Pages/ProductDescriptionPage'
import SubHeader from './Components/Subheader'

function App() {

  return (
    <>
     <div className='d-flex flex-column min-vh-100'>
        <Header />
        <SubHeader/>
        <main className='flex-grow-1'> 
          <Routes>
            <Route path="/" element={<ProductListingPage />}></Route>
            <Route path="/product-description-page/:id" element={<ProductDescriptionPage />}></Route>
          </Routes>
        </main>
        <Footer />
     </div>
    </>
  )
}

export default App
