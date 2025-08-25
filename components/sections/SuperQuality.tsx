import Image from "next/image";
import React from "react";
import Button from "../Button";
import { shoe8 } from "@/public/assets/images";

const SuperQuality = () => {
  return (
    <div className="flex items-center justify-between max-lg:flex-col w-full max-container gap-10">
      <div className="flex flex-col flex-1">
        <h1 className="text-5xl font-bold leading-tight lg:leading-snug">
          We Provide You{" "}
          <span className="text-coral-red max-lg:whitespace-nowrap">
            Super Quality
          </span>{" "}
          Shoes
        </h1>
        <p className="mt-4 info-text max-w-lg">
          Ensuring premium comfort and style, our meticulously crafted footwear
          is designed to elevate your experience, providing you with unmatched
          quality, innovation, and a touch of elegance.
        </p>
        <p className="mt-4 info-text max-w-lg">
          Our dedication to detail and excellence ensures your satisfaction
        </p>
        <div className="mt-10">
          <Button label="view details" />
        </div>
      </div>
      <div className="flex flex-1 justify-center items-center">
        <Image src={shoe8} alt="super-quality" />
      </div>
    </div>
  );
};

export default SuperQuality;
