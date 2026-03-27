import { memo } from "react";
import { Link } from "react-router-dom";
import BaseClass from "../../../services/BaseClass";

const KaGameCard = memo(function KaGameCard({ image, title, onClick, gameId }) {
  const baseClass = new BaseClass();
  const linkTo = baseClass.userId ? `/kagaming/${gameId}` : `/login`;
  return (
    <Link to={linkTo}>
      <div
        onClick={onClick}
        className="w-full max-w-[200px] aspect-square rounded-lg overflow-hidden cursor-pointer hover:scale-105 transition-transform mx-auto"
      >
        <img
          src={`${image}&type=square`}
          alt={title}
          loading="lazy"
          className="w-full h-full object-center"
        />
      </div>
    </Link>
  );
});

export default KaGameCard;
