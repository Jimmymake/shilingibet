import { useLocation, useNavigate } from "react-router-dom";

import { TfiMenu } from "react-icons/tfi";
import { SiChatbot } from "react-icons/si";
import { MdPersonPin, MdOutlineSportsSoccer } from "react-icons/md";
import { LuHouse } from "react-icons/lu";
import { FaCirclePlus } from "react-icons/fa6";
import BaseClass from "../../services/BaseClass";

export default function BottomNav({
  onMenuClick,
  closeAll,
  isSomethingOpen,
  onChatClick,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const base = new BaseClass();

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const safeAction = (e, action) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSomethingOpen) {
      closeAll?.();
    } else {
      action();
    }
  };

  const navigateWithAuth = (e, path) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSomethingOpen) {
      closeAll?.();
      return;
    }
    if (base.userId) {
      navigate(path);
    } else {
      navigate("/login");
    }
  };

  const navItemClass = (active) =>
    `flex flex-col items-center text-[5px] font-semibold cursor-pointer transition-colors duration-200 ${
      active ? "text-primary" : "text-[rgb(151,137,205)]/90"
    }`;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-[#0E161B] border-t border-gray-700 flex justify-around items-center py-2 md:hidden z-50">
      {/* Home */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (isSomethingOpen) {
            closeAll?.();
          } else {
            navigate("/");
          }
        }}
        className={navItemClass(isActive("/"))}
      >
        <LuHouse className="text-xl mb-0.5" />
        <span className="text-[12px]">Home</span>
      </button>

      {/* Sports */}
      <button
        onClick={(e) => navigateWithAuth(e, "/sports")}
        className={navItemClass(isActive("/sports"))}
      >
        <MdOutlineSportsSoccer className="text-xl mb-0.5" />
        <span className="text-[12px]">Sports</span>
      </button>

      {/* Deposit */}
      <button
        onClick={(e) => navigateWithAuth(e, "/deposit")}
        className={navItemClass(isActive("/deposit"))}
      >
        <FaCirclePlus className="text-xl mb-0.5" />
        <span className="text-[12px]">Deposit</span>
      </button>

      {/* Profile */}
      <button
        onClick={(e) => navigateWithAuth(e, "/profile")}
        className={navItemClass(isActive("/profile"))}
      >
        <MdPersonPin className="text-xl mb-0.5" />
        <span className="text-[12px]">Profile</span>
      </button>

      {/* Chat */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (isSomethingOpen) {
            closeAll?.();
            return;
          }
          if (base.userId) {
            onChatClick?.();
          } else {
            navigate("/login");
          }
        }}
        className={navItemClass(false)}
      >
        <SiChatbot className="text-xl mb-0.5" />
        <span className="text-[12px]">Chat</span>
      </button>

      {/* Menu (Drawer) */}
      <button
        onClick={(e) => safeAction(e, () => onMenuClick?.())}
        className={navItemClass(false)}
      >
        <TfiMenu className="text-xl mb-0.5" />
        <span className="text-[12px]">Menu</span>
      </button>
    </div>
  );
}
