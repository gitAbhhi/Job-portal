import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import { ToastContainer } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css"
import Bookmarks from './pages/Bookmarks'



function App() {
  return (
<>

      <ToastContainer />
      <Routes>
        {/* Public Route */}
          <Route path="/" element={<Home/>} />
          <Route path="/bookmark" element={<Bookmarks />} />
      </Routes>
      
    </>

  )
}

export default App
