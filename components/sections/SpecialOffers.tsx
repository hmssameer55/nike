import Image from "next/image";
import React from "react";
import { arrowRight } from "@/public/assets/icons";
import { offer } from "@/public/assets/images";
import Button from "@/components/Button";

const SpecialOffers = () => {
  return (
    <div className="max-container flex flex-col lg:flex-row max-xl:flex-col-reverse items-center justify-between gap-8">
      <div className="flex-1">
        <Image src={offer} alt="offer" />
      </div>
      <div className="flex-1 ">
        <h2 className="text-5xl font-bold">
          <span className="text-coral-red">Special </span>
          Offer
        </h2>
        <p className="mt-8 info-text ">
          Embark on a shopping journey that redefines your experience with
          unbeatable deals. From premier selections to incredible savings, we
          offer unparalleled value that sets us apart.
        </p>
        <p className="mt-4 info-text ">
          Navigate a realm of possibilities designed to fulfill your unique
          desires, surpassing the loftiest expectations. Your journey with us is
          nothing short of exceptional.
        </p>
        <div className="flex items-center  gap-6 mt-10">
          <Button label="Shop now" iconURL={arrowRight} />
          <Button
            label="Learn more"
            backgroundColor="bg-white"
            borderColor="border-slate-gray"
            textColor="text-slate-gray"
          />
        </div>
      </div>
    </div>
  );
};

export default SpecialOffers;
