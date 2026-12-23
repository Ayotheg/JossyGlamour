import { BrowserRouter, Route, Routes } from 'react-router'
import BackToTop from './components/BackToTop.jsx'
import { BookingProvider } from './components/BookingModal.jsx'
import Layout from './components/Layout.jsx'
import ScrollManager from './components/ScrollManager.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    <BrowserRouter>
      <BookingProvider>
        <ScrollManager />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
        <BackToTop />
      </BookingProvider>
    </BrowserRouter>
  )
}

export default App
