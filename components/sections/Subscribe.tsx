import React from "react";
import Button from "../Button";

const Subscribe = () => {
  return (
    <div className="max-container flex flex-col lg:flex-row items-center justify-between w-full gap-10">
      <h2 className="text-5xl font-bold leading-snug">
        Sign Up for <span className="text-coral-red">Updates </span> & Newsletter
      </h2>
      <div className="lg:max-w-[40%] w-full flex items-center max-sm:flex-col gap-5 p-2.5 sm:border sm:border-slate-gray rounded-full">
        <input type="text" placeholder="subscribe@nike.com" className="input" />
        <div className="flex max-sm:justify-end items-center max-sm:w-full">
          <Button label="Sign Up" fullWidth />
        </div>
      </div>
    </div>
  );
};

export default Subscribe;
