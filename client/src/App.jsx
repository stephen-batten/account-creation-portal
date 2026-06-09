import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import SkipIfLoggedIn from './components/SkipIfLoggedIn'

import NavigationBar from './components/NavigationBar'
import Footer from './components/Footer'
import Register from './pages/Register'
import Login from './pages/Login'
import Home from './pages/Home'
import About from './pages/About'
import UserProfile from './pages/UserProfile'
import ForgotPassword from './pages/ForgotPassword'


function App() {
  return (
    <div className='App'>
      <BrowserRouter>
        <NavigationBar />
        
        <main className='flex-grow-1'>
          <Routes>
            <Route path='/' element={<Navigate to='/login' replace/>} />
            <Route path='/about' element={<About />}/>
            <Route path='/forgot-password' element={<ForgotPassword />}/>
            
            <Route element={<SkipIfLoggedIn />}>
              <Route path='/login' element={<Login />}/>
            </Route>
            
            <Route path='/register' element={<Register />}/>

            <Route path='/home' element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }/>


            <Route path='/profile' element={
              <ProtectedRoute>
                <UserProfile />
              </ProtectedRoute>
            }/>
            
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App
