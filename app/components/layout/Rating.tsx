import Carousel from "../ui/carousel";
import { AvatarImage, Avatar } from "../ui/avatar";
import { BiStar } from "react-icons/bi";

const ratings = [
  {
    id: 1,
    name: "Mahmoud",
    rating: 4.5,
    comment: "We are committed to providing our customers with the best service possible.",
    avatar: "https://merakiui.com/images/components/Catalogue-pana.svg",
  },
  {
    id: 2,
    name: "Salma",
    rating: 4.8,
    comment: "Excellent experience, fast support and great design!",
    avatar: "https://merakiui.com/images/components/Catalogue-pana.svg",
  },
  {
    id: 3,
    name: "Ahmed",
    rating: 4.2,
    comment: "Reliable and responsive team. Highly recommended.",
    avatar: "https://merakiui.com/images/components/Catalogue-pana.svg",
  },
];

function renderStars(rating: number) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);

  return (
    <div className="flex items-center text-[#d4af37] text-xl">
      {[...Array(full)].map((_, i) => <BiStar key={`f-${i}`} />)}
      {half && <BiStar className="opacity-50" />}
      {[...Array(empty)].map((_, i) => <BiStar key={`e-${i}`} className="text-gray-300" />)}
    </div>
  );
}

function RatingItem({ name, rating, comment, avatar }: typeof ratings[number]) {
  return (
    <div className="min-h-[10rem] p-4">
      <div className="flex flex-col items-center gap-2">
        <Avatar className="w-16 h-16 border border-[#d4af37] bg-white shadow-sm">
          <AvatarImage src={avatar} alt={name} className="object-cover" />
        </Avatar>
        <h2 className="text-lg font-semibold truncate text-[#4a3f35]">{name}</h2>
        {renderStars(rating)}
        <p className="text-sm text-center text-[#888888]">{comment}</p>
      </div>
    </div>
  );
}

export default function Rating() {
  return (
    <div className="w-full flex justify-center items-center lg:w-2/3 mx-auto rounded-xl overflow-hidden shadow-md">
      <Carousel
        className="bg-[#f9f6f1] rounded-lg"
        autoSlideInterval={4000}
        slidesToShow={1}
        responsive={[
          { breakpoint: 1400, slidesToShow: 3 },
          { breakpoint: 800, slidesToShow: 2 },
          { breakpoint: 500, slidesToShow: 1 },
        ]}
      >
        {ratings.map((rate) => (
          <RatingItem key={rate.id} {...rate} />
        ))}
      </Carousel>
    </div>
  );
}
