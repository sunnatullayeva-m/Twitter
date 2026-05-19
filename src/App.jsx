import { Route, Routes } from "react-router-dom";
import styles from './components/Home/Home.module.scss'
import Home from './components/Home/Home'
import Login from './components/Login/Login'
import Module from './components/Module/Module'
import Contact from './components/Contact/Contact'
import ProfilePage from './components/ProfilePage/ProfilePage'


function App() {
  return (
    <div>


      <Routes>
        <Route path="/" element={<Home/>}/>  
          <Route path='/login' element={<Login />} />
          <Route path="module" element={<Module />} />
          <Route path="contact" element={<Contact />} />
         <Route path="profilepage" element={<ProfilePage />} />

      </Routes>


    </div>
  )
}
export default App;