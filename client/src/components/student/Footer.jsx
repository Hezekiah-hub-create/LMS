import React from "react";
import { assets } from "../../assets/assets";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const isCourseListPage = location.pathname.includes("/course-list");
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you for subscribing with ${email}`);
      setEmail("");
    } else {
      alert("Please enter a valid email address.");
    }
  };
  return (
    <footer className="bg-gray-950 px-0 md:px-36 text-left w-full mt-10">
      <div className="flex flex-col md:flex-row items-start px-8 md:px-0 justify-center gap-10 md:gap-32 py-10 border-b border-white/30">
        <div className="flex flex-col md:items-start items-center w-full">
          <img
            onClick={() => navigate("/")}
            src={assets.logo}
            alt="logo_dark"
            className="w-[150px] h-[140px] lg:-32 cursor-pointer"
          />
        </div>

        <div className="flex flex-col md:items-start items-center w-full">
          <h2 className="font-semibold text-white mb-5">Company</h2>
          <ul className="flex md:flex-col w-full justify-between text-sm text-white/80 md:space-y-2">
            <li className="text-white/60 text-sm">
              <a href="#">Home</a>
            </li>
            <li className="text-white/60 text-sm">
              <a href="#">About Us</a>
            </li>
            <li className="text-white/60 text-sm">
              <a href="#">Contact Us</a>
            </li>
            <li className="text-white/60 text-sm">
              <a href="#">Privacy Policy</a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col md:items-start items-center w-full">
          <h2 className="font-semibold text-white mb-5">Support</h2>
          <ul className="flex md:flex-col w-full justify-between text-sm text-white/80 md:space-y-2">
            <li className="text-white/60 text-sm">
              <a href="#">Help Center</a>
            </li>
            <li className="text-white/60 text-sm">
              <a href="#">FAQs</a>
            </li>
            <li className="text-white/60 text-sm">
              <a href="#">Terms of Service</a>
            </li>
            <li className="text-white/60 text-sm">
              <a href="#">Report Issue</a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col md:items-start items-center w-full">
          <h2 className="font-semibold text-white mb-5">Resources</h2>
          <ul className="flex md:flex-col w-full justify-between text-sm text-white/80 md:space-y-2">
            <li className="text-white/60 text-sm">
              <a href="#">Blog</a>
            </li>
            <li className="text-white/60 text-sm">
              <a href="#">Guides</a>
            </li>
            <li className="text-white/60 text-sm">
              <a href="#">Community</a>
            </li>
            <li className="text-white/60 text-sm">
              <a href="#">Partners</a>
            </li>
          </ul>
        </div>

        <div className="hidden md:flex flex-col items-start w-full">
          <h2 className="font-semibold text-white mb-5">
            Subscribe to our newsletter.
          </h2>
          <p className="text-sm text-white/80">
            The lastest news, articles, and resources, sent to your inbox
            weekly.
          </p>
          <form
            className="flex items-center gap-2 pt-4"
            onSubmit={handleSubmit}
          >
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="border border-gray-500/30 bg-gray-800 text-gray-500 placeholder-gray-500 outline-none w-64 h-9 rounded px-2 text-sm"
              type="email"
              placeholder="Enter your email"
            />
            <button className="bg-blue-600 w-24 h-9 text-white rounded">
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <p className="py-4 text-center text-xs md:text-sm text-white/60">
        Copyright 2025 &copy; by Zek.Dev, All rights reserved
      </p>
    </footer>
  );
};

export default Footer;
