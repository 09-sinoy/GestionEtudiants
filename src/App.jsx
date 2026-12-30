import './App.css'
import ListeUsersFetch from './components/ListeUsersFetch'
import ListeUsersAxios from './components/ListeUsersAxios'
import { Routes, Route } from 'react-router'
import Navbar from './components/Navbar'
import DetailUser from './components/DetailUser'
import Accueil from './pages/Accueil'
import NotFound from './pages/NotFound'


function App() {

  return (
    <>
      <div className='container mt-4'>
        <Navbar />
        <Routes>
          <Route path='/' element = {<Accueil />} />
          <Route path='/fetch' element = {<ListeUsersFetch />} />
          <Route path='/axios' element = {<ListeUsersAxios />} />
          <Route path="/users/:id" element = {<DetailUser />} />
          <Route path="*" element = {<NotFound />} />
        </Routes>
      </div>
    </>
  )
}

export default App
