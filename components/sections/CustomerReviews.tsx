import { reviews } from "@/constants";
import RevewCard from "../ReviewCard";
import ReviewCard from "../ReviewCard";

const CustomerReviews = () => {
  return (
    <div className="max-container">
      <div className="flex flex-col w-full items-center">
        <h2 className="font-bold text-5xl">
          What Our <span className="text-coral-red">Customers </span> Say?
        </h2>
        <p className="info-text max-w-lg text-center mt-8">
          Hear genuine stories from our satisfied customers about their
          exceptional experiences with us.
        </p>
      </div>
      <div className="flex items-center justify-around mt-16">
        {reviews.map((item, i) => (
          <ReviewCard
            key={i}
            imgURL={item.imgURL}
            customerName={item.customerName}
            rating={item.rating}
            feedback={item.feedback}
          />
        ))}
      </div>
    </div>
  );
};

export default CustomerReviews;
