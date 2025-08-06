
import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './pages/LandingPage'
import History from './pages/History'
import PageNotFound from './pages/PageNotFound'
import ResumeGenerator from './pages/ResumeGenerator'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Form from './pages/Form'
import { ToastContainer } from 'react-toastify'

function App() {


  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/history' element={<History />} />
        <Route path='*' element={<PageNotFound />} />
        <Route path='/resumegenerator' element={<ResumeGenerator />} />
        <Route path='/form' element={<Form />} />
      </Routes>
      <Footer />
      <ToastContainer
      
position="top-center"
autoClose={5000}
theme="colored"
/>

    </>
  )
}

export default App
