import { useNavigate } from "react-router-dom";
import BaseClass from "../../services/BaseClass";

const categories = [
  { id: "aviator", label: "Aviator", path: "/playGame/aviator" },
  { id: "sports", label: "Sports", path: "/sports" },
];

export default function GameCategoryTabs() {
  const navigate = useNavigate();
  const baseClass = new BaseClass();

  const handleCategoryClick = (category) => {
    if (baseClass.userId) {
      navigate(category.path);
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="bg-secondary py-2 px-3 rounded-full mt-3 mx-2">
      <div className="flex gap-2 overflow-x-auto no-scrollbar scroll-smooth">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category)}
            className="px-4 py-1.5 rounded-full whitespace-nowrap transition-all duration-200 shrink-0 cursor-pointer text-xs font-medium bg-background/50 text-[rgb(151,137,205)]/90 hover:bg-primary hover:text-black"
          >
            {category.label}
          </button>
        ))}
      </div>
    </div>
  );
}
