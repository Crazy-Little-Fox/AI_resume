
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from "./layout/MainLayout";
import NavTabLayout from './layout/NavTabLayout'
import Upload from './pages/upload';
import Diary from './pages/diary';
import Edit from './pages/edit';
function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route  element={<MainLayout/>}>
          <Route path="/" element={<NavTabLayout/>}>
          <Route path='upload' element={<Upload/>}/>
          <Route path="diary" element={<Diary/>}/>
          </Route>
          <Route  path="/edit" element={<Edit/>}/>
        </Route>
      </Routes>
    </Router>
    </>
  )
}

export default App
