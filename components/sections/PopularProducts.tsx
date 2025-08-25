import React from "react";
import { products } from "@/constants";
import Image from "next/image";
import Button from "../Button";
import { arrowRight } from "@/public/assets/icons";
import PopularProductCard from "../PopularProductCard";

const PopularProducts = () => {
  return (
    <section id="products" className="max-container max-sm:mt-12">
      <div className="flex flex-col gap-4">
        <h2 className="text-5xl font-bold font-palanquin">
          Our <span className="text-coral-red">Popular</span> Products
        </h2>
        <p className="font-montserrat text-slate-gray text-lg leading-8 sm:max-w-xl">
          Browse our most sought-after Nike footwear—where performance meets
          style and comfort.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-12">
        {products.map((product) => (
          <PopularProductCard
            key={product.name}
            imgURL={product.imgURL}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>
    </section>
  );
};

export default PopularProducts;
