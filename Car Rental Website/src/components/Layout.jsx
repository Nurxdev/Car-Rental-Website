import Nav from "./Nav"
import { Outlet } from "react-router-dom"
import React from 'react'
const Layout = () => {
  return (
    <>
    <Nav/>
    <main>
      <Outlet/>
      
    </main>
    </>
  )
}

export default Layout