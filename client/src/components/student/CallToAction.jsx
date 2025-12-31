import React from "react";
import { assets } from "../../assets/assets";

const CallToAction = () => {
  return (
    <div className="flex flex-col items-center gap-4 pt-10 pb-20 px-8 md:px-0">
      <h1 className="text-xl md:text-4xl text-gray-800  font-semibold">
        Learn anything, anytime, anywhere
      </h1>

      <p className="text-gray-500 sm:text-sm mt-3">
        Unlock your potential with flexible online courses.
        <br />
        Master new skills, advance your career, or explore a passion.
        <br />
        Learn at your own pace—whenever and wherever you choose.
        <br />
        Start your journey with us today!
      </p>
      <div className="flex items-center font-medium gap-6 mt-4">
        <button
          type="submit"
          className="bg-blue-600 rounded text-white md:px-10 px-7 md:py-3 py-2 mx-1"
        >
          Get Started
        </button>
        <button className="flex items-center gap-2">
          Learn More <img src={assets.arrow_icon} alt="arrow_icon" />
        </button>
      </div>
    </div>
  );
};

export default CallToAction;
