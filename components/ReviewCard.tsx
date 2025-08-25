import { star } from "@/public/assets/icons";
import Image, { StaticImageData } from "next/image";

interface IReviewCard {
  imgURL: StaticImageData;
  customerName: string;
  rating: string | number;
  feedback: string;
}

const ReviewCard = ({
  imgURL,
  customerName,
  rating,
  feedback,
}: IReviewCard) => {
  return (
    <div className="flex flex-col items-center justify-center">
      <Image src={imgURL} alt={customerName} width={150} height={150} className="rounded-full" />
      <p className="info-text max-w-sm text-center mt-6">{feedback}</p>
      <div className="flex items-center gap-2 mt-2 mb-3">
        <Image src={star} alt={"star"} width={20} height={20} />{" "}
        <span className="font-montserrat text-xl leading-normal text-slate-gray"> ({rating}) </span>
      </div>
      <p className="text-3xl font-semibold">{customerName}</p>
    </div>
  );
};

export default ReviewCard;
