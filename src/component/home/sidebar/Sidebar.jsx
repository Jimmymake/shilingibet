import { Drawer } from "antd";
import SidebarItem from "./SidebarItem";
import { AiFillHome } from "react-icons/ai";
import { FaPlane } from "react-icons/fa6";
import { MdOutlineSportsSoccer, MdCasino } from "react-icons/md";
import { RiCustomerService2Fill } from "react-icons/ri";
import { BiWallet, BiMoneyWithdraw } from "react-icons/bi";
import { IoClose } from "react-icons/io5";
// import { GiSlotMachine, GiSpinningBlades } from "react-icons/gi";
// import { FaFire, FaDice } from "react-icons/fa6";
// import { TbCrash } from "react-icons/tb";
import { Link } from "react-router-dom";
import BaseClass from "../../../services/BaseClass";
import { LoadGanjiSupport } from "../../profile/LoadGanjiSupport";

export default function Sidebar({
  isMobile,
  showSidebar,
  setShowSidebar,
  collapsed,
}) {
  const effectiveCollapsed = isMobile ? false : collapsed;
  const base = new BaseClass();
  const linkAviator = base?.userId ? "/playGame/aviator" : "/login";
  const linkSports = base?.userId ? "/sports" : "/login";
  const linkAviatrix = base?.userId ? "/aviatrix" : "/login";
  const linkPopular = base?.userId ? "/casino/popular" : "/login";
  const linkCrash = base?.userId ? "/casino/crash" : "/login";
  const linkSlots = base?.userId ? "/casino/slots" : "/login";
  const linkRoulette = base?.userId ? "/casino/roulette" : "/login";
  const linkCasino = base?.userId ? "/casino/casino" : "/login";
  const linkSpins = base?.userId ? "/casino/spins" : "/login";
  // iMoon uses its own launcher route: /imoon/:gameID
  const linkiMoon = base?.userId ? "/imoon/1001" : "/login";
  const linkDeposit = base?.userId ? "/deposit" : "/login";
  const linkWithdraw = base?.userId ? "/withdraw" : "/login";

  const closeMobile = () => {
    if (isMobile) setShowSidebar(false);
  };

  // const sidebarInner = (
  // <div className="px-3 pb-5 pt-2 bg-secondary h-full space-y-2 overflow-y-auto no-scrollbar">
  //   {/* LOBBY */}
  //   <Link to="/">
  //     <div
  //       className={`
  //         bg-primary rounded-lg cursor-pointer mb-3
  //         flex items-center text-black font-semibold
  //         ${collapsed ? "justify-center px-2 py-3" : "px-4 py-2 gap-3"}
  //       `}
  //     >
  //       <AiFillHome size={20} />
  //       {!effectiveCollapsed && <span>Lobby</span>}
  //     </div>
  //   </Link>

  const sidebarInner = (
    <div className="px-3 pb-5 bg-secondary h-full space-y-2 overflow-y-auto no-scrollbar">
      {/* Mobile top spacer (close button area) */}
      {isMobile && <div className="h-16" />}

      {/* LOBBY */}
      <Link to="/" onClick={closeMobile}>
        <div
          className={`
          bg-primary rounded-lg cursor-pointer mb-3 
          flex items-center text-black font-semibold 
          ${effectiveCollapsed ? "justify-center px-2 py-3" : "px-4 py-2 gap-3"}
        `}
        >
          <AiFillHome size={20} />
          {!effectiveCollapsed && <span>Lobby</span>}
        </div>
      </Link>

      {/* GAMES */}
      <div className="space-y-1">
        <SidebarItem
          to={linkAviator}
          icon={<FaPlane />}
          label="Aviator"
          onClick={closeMobile}
          collapsed={effectiveCollapsed}
          isFirst
        />

        <SidebarItem
          to={linkSports}
          icon={<MdOutlineSportsSoccer />}
          label="Sports"
          onClick={closeMobile}
          collapsed={effectiveCollapsed}
        />
<SidebarItem

to={linkiMoon}
  icon={<FaPlane />}
   label="Imoon Play"
          onClick={closeMobile}
          collapsed={effectiveCollapsed}
/>
        {/* <SidebarItem
          to={linkAviatrix}
          icon={<FaPlane />}
          label="Aviatrix"
          onClick={closeMobile}
          collapsed={effectiveCollapsed}
        /> */}

        {/* <SidebarItem
          to={linkPopular}
          icon={<FaFire />}
          label="Popular"
          onClick={closeMobile}
          collapsed={effectiveCollapsed}
        /> */}

        {/* <SidebarItem
          to={linkCrash}
          icon={<TbCrash />}
          label="Crash"
          onClick={closeMobile}
          collapsed={effectiveCollapsed}
        /> */}

        {/* <SidebarItem
          to={linkSlots}
          icon={<GiSlotMachine />}
          label="Slots"
          onClick={closeMobile}
          collapsed={effectiveCollapsed}
        /> */}

        {/* <SidebarItem
          to={linkRoulette}
          icon={<MdCasino />}
          label="Roulette"
          onClick={closeMobile}
          collapsed={effectiveCollapsed}
        /> */}

        {/* <SidebarItem
          to={linkCasino}
          icon={<FaDice />}
          label="Casino"
          onClick={closeMobile}
          collapsed={effectiveCollapsed}
        /> */}

        {/* <SidebarItem
          to={linkSpins}
          icon={<GiSpinningBlades />}
          label="Spins"
          onClick={closeMobile}
          collapsed={effectiveCollapsed}
          isLast
        /> */}
      </div>

      {/* WALLET */}
      <div className="space-y-1">
        <SidebarItem
          to={linkDeposit}
          icon={<BiWallet />}
          label="Deposit"
          onClick={closeMobile}
          collapsed={effectiveCollapsed}
          isFirst
        />
        <SidebarItem
          to={linkWithdraw}
          icon={<BiMoneyWithdraw />}
          label="Withdraw"
          onClick={closeMobile}
          collapsed={effectiveCollapsed}
          isLast
        />
      </div>

      {/* SUPPORT */}
      <div className="space-y-1">
        <SidebarItem
          icon={<RiCustomerService2Fill />}
          label="Live Support"
          collapsed={effectiveCollapsed}
          onClick={() => {
            closeMobile();
            LoadGanjiSupport();
          }}
          isFirst
          isLast
        />
      </div>
    </div>
  );

  return (
    <>
      {isMobile ? (
        <Drawer
          placement="left"
          open={showSidebar}
          onClose={() => setShowSidebar(false)}
          closable={false}
          styles={{
            header: { display: "none" },
            body: { padding: 0, background: "#0E161B" },
            content: { background: "#0E161B" },
            mask: { background: "rgba(0,0,0,0.6)" },
          }}
          width="80%"
          destroyOnClose
        >
          {/* Close Button */}
          <div
            className="absolute top-3 right-3 p-2 bg-[#1B2731] rounded-full cursor-pointer"
            onClick={() => setShowSidebar(false)}
          >
            <IoClose size={18} className="text-white" />
          </div>

          {sidebarInner}
        </Drawer>
      ) : (
        <aside
          className={`${
            collapsed ? "w-20" : "w-64"
          } bg-[#0E161B] transition-all duration-300 h-screen sticky top-0`}
        >
          {sidebarInner}
        </aside>
      )}

    </>
  );
}
