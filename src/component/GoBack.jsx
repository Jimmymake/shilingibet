import { useNavigate } from "react-router-dom";
import { IoChevronBackOutline } from "react-icons/io5";

export default function GoBack() {
  const navigate = useNavigate();

  return (
    <div className="md:hidden   border-white/10">
      <div className="flex items-center gap-3 px-4 py-3">
        <button
          onClick={() => navigate(-1)}
          className="w-8 h-8 flex items-center justify-center rounded-md bg-secondary text-[rgb(151,137,205)]/90 hover:bg-primary hover:text-black transition cursor-pointer"
        >
          <IoChevronBackOutline size={20} />
        </button>
        <span className="text-base font-semibold text-[rgb(151,137,205)]/90">
          Go Back
        </span>
      </div>
    </div>
  );
}
