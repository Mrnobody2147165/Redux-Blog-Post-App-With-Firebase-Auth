import App from './App.jsx'
import CreatePost from './Components/CreatePost/CreatePost.jsx'
import UpdatePost from './Components/EditPost/EditPost.jsx'
import Login from './Pages/Login.jsx'
import Signup from './Pages/Signup.jsx'
import { Routes , Route } from 'react-router'
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'

const Wrapper = () => {
 const theme = useSelector(state => state.theme.value);
 
  useEffect(() => {
   document.documentElement.setAttribute('theme' , theme);
  },[theme]);

  return (
     <Routes>
        <Route path='/Signup' element={<Signup/>}></Route>
        <Route path='/Login' element={<Login/>}></Route>
        <Route path='/' element={<App/>}></Route>
        <Route path='/CreatePost' element={<CreatePost/>}></Route>
        <Route path='/edit/*' element={<UpdatePost/>}></Route>
      </Routes>
  )
}

export default Wrapper