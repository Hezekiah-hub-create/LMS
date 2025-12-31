import React, { useContext } from "react";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";
import { AppContext } from "../../context/AppContext";

const Navbar = () => {
  const { navigate, isEducator } = useContext(AppContext);
  const isCourseListPage = location.pathname.includes("/course-list");

  const { openSignIn } = useClerk();

  const { user } = useUser();

  return (
    <div
      className={`flex items-center justify-between px-4 sm:px-10 md:px-14 lg:px-36 border-b border-gray-500 py-1 ${
        isCourseListPage ? "bg-white" : "bg-cyan-100/70"
      }`}
    >
      <img
        onClick={() => navigate("/")}
        src={assets.logo_dark}
        alt="logo"
        className="w-[150px] h-[140px] lg:-32 cursor-pointer"
      />
      <div className="hidden md:flex items-center gap-5 text-gray-500 text-xl">
        <div className="flex items-center gap-5">
          {user && (
            <>
              <button onClick={() => navigate("/educator")}>
                {isEducator ? "Educator Dashboard" : "Become Educator"}
              </button>{" "}
              |<Link to="/my-enrollments">My Enrollments</Link>
            </>
          )}
        </div>
        {user ? (
          <UserButton
            appearance={{
              elements: {
                userButtonAvatarBox: "w-14 h-14",
              },
            }}
          />
        ) : (
          <button
            onClick={() => openSignIn()}
            className="bg-blue-600 text-white py-3 px-8 rounded-full"
          >
            Create Account
          </button>
        )}
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden flex items-center gap-2 sm:gap-5 text-gray-500">
        <div className="flex items-center gap-1 sm:gap-2 max-sm:text-xs">
          {user && (
            <>
              <button onClick={() => navigate("/educator")}>
                {isEducator ? "Educator Dashboard" : "Become Educator"}
              </button>{" "}
              | <Link to="/my-enrollments">My Enrollments</Link>
            </>
          )}
        </div>
        {user ? (
          <UserButton
            appearance={{
              elements: {
                userButtonAvatarBox: "w-14 h-14",
              },
            }}
          />
        ) : (
          <button onClick={() => openSignIn()}>
            <img src={assets.user_icon} alt="" className="w-10 h-10" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
