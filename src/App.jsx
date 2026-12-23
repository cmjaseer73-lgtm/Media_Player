import { Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Landing from './pages/Landing'
import Home from './pages/Home'
import History from './pages/History'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  return (
    <div className="mp-app-shell">
      <Header />
      <main className="mp-main-content">
        <Routes>
          <Route element={<Landing />} path="/" />
          <Route element={<Home />} path="/home" />
          <Route element={<History />} path="/history" />
        </Routes>
      </main>
      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="dark"
      />
    </div>
  )
}

export default App
