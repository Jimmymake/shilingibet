import { useNavigate } from "react-router-dom";
import BaseClass from "../../../services/BaseClass";

function BgamingCard({ title, identifier, onClick }) {
  const navigate = useNavigate();
  const base = new BaseClass();

  const handleClick = (e) => {
    e.preventDefault();
    onClick?.();
    if (base.userId) {
      navigate(`/bgaming/${identifier}`);
    } else {
      navigate("/login");
    }
  };

  return (
    <div
      onClick={handleClick}
      className="w-full max-w-[200px] aspect-square rounded-lg overflow-hidden shadow-md cursor-pointer hover:scale-105 transition-transform mx-auto"
    >
      <img
        src={`https://cdn.softswiss.net/i/s3/softswiss/${identifier}.png`}
        alt={title}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  );
}

export default BgamingCard;
