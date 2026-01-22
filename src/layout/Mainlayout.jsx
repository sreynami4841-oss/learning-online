import React from 'react'
import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'
const mainlayout = () => {
  return (
    <div>
      <Header/>

<Outlet/>

<Footer/>

    </div>
  )
}

export default mainlayout