import { star } from "@/public/assets/icons";
import Image, { StaticImageData } from "next/image";
import React from "react";

interface IPopularProductCard {
  imgURL: StaticImageData;
  name: string;
  price: string | number;
}

const PopularProductCard = ({ imgURL, name, price }: IPopularProductCard) => {
  return (
    <div className="flex flex-col flex-1">
      <Image src={imgURL} alt={name} width={300} height={300} />
      <div className="space-y-2.5 mt-5">
        <div className="flex items-center gap-2">
          <Image src={star} alt="rating" width={25} height={20} />
          <span className="font-montserrat text-xl leading-normal text-slate-gray">
            (4.5+)
          </span>
        </div>
        <p className="text-2xl font-semibold">{name}</p>
        <p className="font-semibold text-3xl text-coral-red">{price}</p>
      </div>
    </div>
  );
};

export default PopularProductCard;
