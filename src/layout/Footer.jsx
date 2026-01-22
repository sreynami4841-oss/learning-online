import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-[#050a18] text-gray-400 pt-16 pb-8">
      <div className="w-full md:w-4/5 m-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-800 pb-12">
          
          {/* Brand & Contact */}
          
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white ">
              <img src="https://scontent.fpnh8-1.fna.fbcdn.net/v/t39.30808-6/291899231_490273779567291_1388030499081494942_n.png?_nc_cat=105&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeF8wwI8i_CmDzZ0oMJCJA5FzIeB493tZLfMh4Hj3e1kt2TleK44pShbMKMsTT87vXXDwbdPQMX1zxseBKNz_edR&_nc_ohc=2tk2mp-Ti3MQ7kNvwHudUBH&_nc_oc=AdkttprJ6LA6pKHIkqJqxOhbL6mNqPKzVDJHzyZE41zHY_-qSpEv0RJ7lEFQwPJjHTE&_nc_zt=23&_nc_ht=scontent.fpnh8-1.fna&_nc_gid=tsGa-seCxcvWN0h9zXOPAA&oh=00_Afox5u2TiBtraPU3e3OHrak3so3AUOBvbt3PDIVTFxMzJg&oe=696BB947" alt="logo" className="w-10 h-10" />
              <h2 className="text-xl font-bold uppercase tracking-wider">ETEC CENTER</h2>
            </div>
            <p className="text-sm leading-relaxed">
              Empowering learners worldwide with high-quality online courses. Learn new skills, advance your career, and achieve your goals.
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2"><MdEmail className="text-blue-500" /> support@learnhub.com</div>
              <div className="flex items-center gap-2"><MdPhone className="text-blue-500" /> +1 (555) 123-4567</div>
              <div className="flex items-center gap-2"><MdLocationOn className="text-blue-500" /> 123 Learning St, Education City</div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {["About Us", "Courses", "Instructors", "Pricing", "Blog", "Contact"].map(link => (
                <li key={link}><a href="#" className="hover:text-white transition">{link}</a></li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold mb-6">Categories</h4>
            <ul className="space-y-3 text-sm">
              {["Web Development", "Mobile Development", "Data Science", "Design", "Business", "Marketing"].map(cat => (
                <li key={cat}><a href="#" className="hover:text-white transition">{cat}</a></li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-6">Support</h4>
            <ul className="text-sm space-y-3 mb-8">
              <li><a href="#" className="hover:text-white transition">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              <li className="mt-5 flex flex-col gap-1.5"></li>
            </ul>
            <h4 className="text-white text-xs font-bold uppercase mb-4 tracking-widest">Subscribe to Newsletter</h4>
            <div className="flex">
              <input type="email" placeholder="Your email" className="bg-[#0a1128] border border-gray-700 px-4 py-2 w-full outline-none text-white text-sm rounded-l focus:border-blue-500" />
              <button className="bg-blue-600 text-white px-4 py-2 text-sm rounded-r hover:bg-blue-700 transition">Subscribe</button>
            </div>
          </div>
        </div>
        {/* Footer Bottom */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs">
          <p>© 2024 LearnHub. All rights reserved.</p>
          
          <div className="flex gap-3">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube].map((Icon, i) => (
              <a key={i} href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition">
                <Icon />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span>We Accept:</span>
            {["VISA", "MC", "AMEX"].map(card => (
              <span key={card} className="bg-gray-800 px-2 py-1 rounded font-bold">{card}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;