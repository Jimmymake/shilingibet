import { Carousel } from "antd";
import { useEffect, useState } from "react";

const categories = [
  { bgImage: "/1.png" },
   { bgImage: "/2.png" },
    { bgImage: "/3.png" },
     { bgImage: "/4.png" },
      { bgImage: "/5.png" },
       { bgImage: "/6.png" },
 
];

function CategoryCard({ bgImage }) {
  return (
    <div className="w-full h-40 rounded-lg overflow-hidden bg-gray-100">
      <img src={bgImage} alt="" className="w-full h-full object-center" />
    </div>
  );
}

export default function GameCategories() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="px-2 mt-2">
      {isMobile ? (
        <Carousel autoplay dots infinite className="w-full">
          {categories.map((cat, index) => (
            <div key={index} className="px-1">
              <CategoryCard {...cat} />
            </div>
          ))}
        </Carousel>
      ) : (
        <Carousel
          autoplay
          dots
          infinite
          className="w-full"
          slidesToShow={3}
          slidesToScroll={3}
        >
          {categories.map((cat, index) => (
            <div key={index} className="px-2">
              <CategoryCard {...cat} />
            </div>
          ))}
        </Carousel>
      )}
    </div>
  );
}
