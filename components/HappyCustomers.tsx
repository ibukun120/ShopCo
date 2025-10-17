import React from "react";

const testimonials = [
  {
    id: 1,
    name: "Sarah M. ✅",
    text: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
  },
  {
    id: 2,
    name: "John D. ✅",
    text: "Shop.co never disappoints! Fast delivery and amazing quality. Definitely my go-to fashion store now.",
  },
  {
    id: 3,
    name: "Emily R. ✅",
    text: "I love the variety and how comfortable everything feels. The designs are so trendy!",
  },
  {
    id: 4,
    name: "Michael T. ✅",
    text: "Affordable and stylish — what more could you ask for? Highly recommend Shop.co!",
  },
  {
    id: 5,
    name: "Olivia P. ✅",
    text: "Customer service was excellent and the product quality is unmatched. 5 stars!",
  },
];

const HappyCustomers = () => {
  return (
    <div className="py-20 bg-white">
      <div className="text-black w-full md:w-4/5 mx-auto space-y-10">
        <h1 className="uppercase text-3xl md:text-5xl font-extrabold text-center">
          Our Happy Customers
        </h1>

        <div className="flex overflow-x-auto space-x-6 px-4 md:px-0 snap-x snap-mandatory scrollbar-hide">
          {testimonials.map((review) => (
            <div
              key={review.id}
              className="min-w-[300px] md:min-w-[350px] p-6 md:p-8 space-y-3 border border-black rounded-2xl snap-center shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div>⭐⭐⭐⭐⭐</div>
              <h2 className="font-semibold">{review.name}</h2>
              <p className="text-gray-700 text-sm md:text-base">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HappyCustomers;
