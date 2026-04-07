import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CartProvider } from './features/ecommerce/CartContext'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home/Home'
import Programs from './pages/Programs'
import Transformations from './pages/Transformations'
import Facility from './pages/Facility'
import Franchise from './pages/Franchise'
import Shop from './pages/Shop'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import AdminLayout from './components/admin/AdminLayout'
import AdminDashboard from './pages/Admin/AdminDashboard'
import AdminProducts from './pages/Admin/AdminProducts'
import AdminOrders from './pages/Admin/AdminOrders'
import BulkUpload from './pages/Admin/BulkUpload'
import AdminLogin from './pages/Admin/AdminLogin'
import ProtectedRoute from './components/auth/ProtectedRoute'
import ProductDetail from './pages/ProductDetail'
import { AuthProvider } from './features/auth/AuthContext'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="app-wrapper">
            <Routes>
              {/* PUBLIC ROUTES */}
              <Route path="/" element={<><Header /><main><Home /></main><Footer /></>} />
              <Route path="/programs" element={<><Header /><main><Programs /></main><Footer /></>} />
              <Route path="/transformations" element={<><Header /><main><Transformations /></main><Footer /></>} />
              <Route path="/facility" element={<><Header /><main><Facility /></main><Footer /></>} />
              <Route path="/franchise" element={<><Header /><main><Franchise /></main><Footer /></>} />
              <Route path="/shop" element={<><Header /><main><Shop /></main><Footer /></>} />
              <Route path="/product/:id" element={<><Header /><main><ProductDetail /></main><Footer /></>} />
              <Route path="/cart" element={<><Header /><main><Cart /></main><Footer /></>} />
              <Route path="/checkout" element={<><Header /><main><Checkout /></main><Footer /></>} />

              {/* ADMIN LOGIN */}
              <Route path="/admin/login" element={<AdminLogin />} />

              {/* ADMIN ROUTES (PROTECTED) */}
              <Route element={<ProtectedRoute />}>
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="products" element={<AdminProducts />} />
                  <Route path="bulk" element={<BulkUpload />} />
                  <Route path="orders" element={<AdminOrders />} />
                </Route>
              </Route>
            </Routes>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
