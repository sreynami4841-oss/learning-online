import React, { useState } from "react";
import { NavLink } from "react-router-dom"; // Changed Link to NavLink
import { HiOutlineHome } from "react-icons/hi";
import { IoMenuSharp, IoCloseSharp } from "react-icons/io5"; 
import { 
  IoPersonCircleOutline, 
  IoSettingsOutline, 
  IoMailOutline, 
  IoInformationCircleOutline 
} from "react-icons/io5";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Home", icon: <HiOutlineHome /> },
    { to: "/about", label: "About", icon: <IoPersonCircleOutline /> },
    { to: "/services", label: "Services", icon: <IoSettingsOutline /> },
    { to: "/contact", label: "Contact", icon: <IoMailOutline /> },
    { to: "/info", label: "Info", icon: <IoInformationCircleOutline /> },
  ];

  // Helper function to handle active styling
  const activeStyle = ({ isActive }) => 
    `flex gap-1.5 items-center text-lg font-semibold transition-colors ${
      isActive ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
    }`;

  const mobileActiveStyle = ({ isActive }) => 
    `flex gap-4 items-center text-xl font-bold transition-colors ${
      isActive ? "text-blue-600" : "text-gray-800 hover:text-blue-600"
    }`;

  return (
    <div className="font-sans">
      <nav className="shadow-md bg-white sticky top-0 z-50">
        <div className="w-[95%] md:w-4/5 m-auto flex justify-between items-center h-16">
          
          {/* LOGO */}
          <div className="w-12">
            <img
              className="w-full h-full object-contain"
              src="https://scontent.fpnh8-1.fna.fbcdn.net/v/t39.30808-6/291899231_490273779567291_1388030499081494942_n.png?_nc_cat=105&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeF8wwI8i_CmDzZ0oMJCJA5FzIeB493tZLfMh4Hj3e1kt2TleK44pShbMKMsTT87vXXDwbdPQMX1zxseBKNz_edR&_nc_ohc=2tk2mp-Ti3MQ7kNvwHudUBH&_nc_oc=AdkttprJ6LA6pKHIkqJqxOhbL6mNqPKzVDJHzyZE41zHY_-qSpEv0RJ7lEFQwPJjHTE&_nc_zt=23&_nc_ht=scontent.fpnh8-1.fna&_nc_gid=tsGa-seCxcvWN0h9zXOPAA&oh=00_Afox5u2TiBtraPU3e3OHrak3so3AUOBvbt3PDIVTFxMzJg&oe=696BB947"
              alt="Logo"
            />
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden md:block h-full">
            <ul className="flex gap-6 items-center h-full">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} className={activeStyle}>
                    <span className="text-xl">{link.icon}</span>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* MOBILE TOGGLE */}
          <div className="md:hidden">
            <IoMenuSharp 
              className="text-3xl cursor-pointer text-gray-700" 
              onClick={() => setMenuOpen(true)}
            />
          </div>
        </div>
      </nav>

      {/* --- MOBILE SIDEBAR --- */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      <div 
        className={`fixed top-0 right-0 h-screen w-3/4 max-w-xs bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-5 border-b">
          <span className="font-bold text-xl text-blue-600">MENU</span>
          <IoCloseSharp 
            className="text-3xl cursor-pointer" 
            onClick={() => setMenuOpen(false)}
          />
        </div>
        <ul className="flex flex-col p-6 gap-6">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink 
                to={link.to} 
                onClick={() => setMenuOpen(false)} 
                className={mobileActiveStyle}
              >
                <span className="text-2xl">{link.icon}</span>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Header;