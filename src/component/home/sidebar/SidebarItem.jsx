// import { Link, useLocation } from "react-router-dom";

// export default function SidebarItem({
//   icon,
//   label,
//   to,
//   onClick,
//   collapsed,
//   isFirst,
//   isLast,
// }) {
//   const location = useLocation();
//   const isActive = to
//     ? location.pathname === to || location.pathname.startsWith(to + "/")
//     : false;

//   const roundedClass =
//     isFirst && isLast
//       ? "rounded-lg"
//       : isFirst
//       ? "rounded-t-lg"
//       : isLast
//       ? "rounded-b-lg"
//       : "";

//   const content = (
//     <div
//       className={`${
//         isActive ? "p-1.5" : ""
//       } ${roundedClass} bg-[rgb(151,137,205)]/10`}
//     >
//       <div
//         onClick={onClick}
//         className={`
//           flex items-center justify-center cursor-pointer transition-colors
//           ${collapsed ? "px-3 py-3" : "px-4 py-3 justify-start gap-3"}
//           ${
//             isActive
//               ? "rounded-lg bg-primary text-black"
//               : "text-[rgb(151,137,205)]/90"
//           }
//         `}
//       >
//         <span
//           className={`${
//             isActive ? "text-black" : "text-[rgb(151,137,205)]/90"
//           } text-xl`}
//         >
//           {icon}
//         </span>
//         {!collapsed && <span className="text-sm font-medium">{label}</span>}
//       </div>
//     </div>
//   );

//   return to ? <Link to={to}>{content}</Link> : content;
// }

import { Link, useLocation } from "react-router-dom";

export default function SidebarItem({
  icon,
  label,
  to,
  onClick,
  collapsed,
  isFirst,
  isLast,
  download,
}) {
  const location = useLocation();
  const isActive = to
    ? location.pathname === to || location.pathname.startsWith(to + "/")
    : false;

  const roundedClass =
    isFirst && isLast
      ? "rounded-lg"
      : isFirst
      ? "rounded-t-lg"
      : isLast
      ? "rounded-b-lg"
      : "";

  const isDownloadLink = download && to;
  const Wrapper = isDownloadLink ? "a" : to ? Link : "div";
  const wrapperProps = isDownloadLink
    ? { href: to, download: true, onClick }
    : to
    ? { to, onClick }
    : { onClick };

  return (
    <Wrapper {...wrapperProps}>
      <div
        className={`${
          isActive ? "p-1.5" : ""
        } ${roundedClass} bg-[rgb(151,137,205)]/10`}
      >
        <div
          className={`
            flex items-center cursor-pointer transition-colors
            ${collapsed ? "px-3 py-3 justify-center" : "px-4 py-3 gap-3"}
            ${
              isActive
                ? "rounded-lg bg-primary text-black"
                : "text-[rgb(151,137,205)]/90"
            }
          `}
        >
          <span
            className={`${
              isActive ? "text-black" : "text-[rgb(151,137,205)]/90"
            } text-xl`}
          >
            {icon}
          </span>
          {!collapsed && <span className="text-sm font-medium">{label}</span>}
        </div>
      </div>
    </Wrapper>
  );
}
