"use client";

import React, { useState } from "react";
import Button from "../Button";
import { arrowRight } from "@/public/assets/icons";
import { shoes, statistics } from "@/constants";
import { bigShoe1 } from "@/public/assets/images";
import Image from "next/image";
import ShoeCard from "../ShoeCard";

const Hero = () => {
  const [bigShoeImg, setBigShoeImg] = useState(bigShoe1);

  const handleChangeShoe = (img: any) => {
    setBigShoeImg(img);
  };

  return (
    <div className="w-full flex flex-col xl:flex-row justify-center min-h-screen gap-10 max-container">
      <div className="relative xl:w-2/5 flex flex-col justify-center items-start w-full max-xl:padding-x pt-28">
        <p className="font-montserrat text-coral-red text-xl">
          Our Summer Collection
        </p>
        <h1 className="mt-10 font-palanquin text-8xl max-sm:text-[72px] max-sm:leading-[82px]  font-bold">
          <span className="xl:bg-white xl:whitespace-nowrap relative z-10 pr-10 md:leading-28">
            The New Arrival
          </span>
          <br />
          <span className="text-coral-red inline-block mt-4">Nike</span> Shoes
        </h1>
        <p className="font-montserrat text-slate-gray text-lg leading-8 mt-6 mb-14 sm:max-w-sm">
          Discover stylish Nike arrivals, quality <br /> comfort, and innovation
          for your active life.
        </p>
        <Button label="shop now" iconURL={arrowRight} />
        <div className="flex md:justify-start justify-between md:items-start items-center flex-wrap w-full mt-16 md:mt-20 gap-8 md:gap-16">
          {statistics.map((stat, index) => (
            <div key={index}>
              <p className="text-4xl font-palanquin font-bold">{stat.value}</p>
              <p className="leading-7 font-montserrat text-slate-gray">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative flex flex-1 items-center justify-center xl:min-h-screen  max-xl:py-40 bg-primary bg-hero bg-cover bg-center">
        <Image
          src={bigShoeImg}
          alt="big shoe 1"
          className="object-contain"
          width={480}
          height={480}
          quality={100}
        />
        <div className="flex sm:gap-6 gap-4 absolute -bottom-[5%] sm:left-[10%] max-sm:px-6">
          {shoes.map((image, index) => (
            <div key={index}>
              <ShoeCard
                imgURL={image}
                changeBigShoeImage={handleChangeShoe}
                bigShoeImg={bigShoeImg}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
