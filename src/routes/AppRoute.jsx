import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Mainlayout from "../layout/Mainlayout";
import About from "../pages/About";
import Contact from "../pages/Contact";

const AppRoute = () => {
  return (
    <>
      <Routes>
        
        <Route element={<Mainlayout/>}>

          <Route index element={<Home />}/>
          <Route path="/About" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />
          
          </Route>
      </Routes>
    </>
  );
};

export default AppRoute;
