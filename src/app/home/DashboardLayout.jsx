import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../../component/Navbar";
import SearchModal from "../../component/home/SearchModal";
import BottomNav from "../../component/home/BottomNav";
import AppDownloadPopup from "../../component/home/AppDownloadPopup";
import DownloadBanner from "../../component/home/DownloadBanner";
import Sidebar from "../../component/home/sidebar/Sidebar";
import ChatSidebar from "../../component/home/chatSidebar/ChatSidebar";
import { ChatProvider } from "../../context/ChatProvider";

function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAppModalOpen, setIsAppModalOpen] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatCollapsed, setChatCollapsed] = useState(false);
  const chatWidth = chatCollapsed ? 320 : 380;
  const isSomethingOpen =
    showSidebar || isSearchOpen || isAppModalOpen || showChat;

  const closeAll = () => {
    setShowSidebar(false);
    setIsSearchOpen(false);
    setIsAppModalOpen(false);
    setShowChat(false);
  };

  const user = JSON.parse(localStorage.getItem("user"));


  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Show popup once on first visit
  useEffect(() => {
    const seen = localStorage.getItem("seenAppPopup");
    if (!seen) {
      setIsAppModalOpen(true);
      localStorage.setItem("seenAppPopup", "true");
    }
  }, []);

  // Lock body scroll when overlays are open
  useEffect(() => {
    if (!isMobile) return;
    document.body.style.overflow = isSomethingOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobile, isSomethingOpen]);
  const cleanToken = user?.token?.replace("Bearer ", "");

  return (
    <div
      className="flex flex-col h-screen bg-secondary text-textColor no-scrollbar transition-all duration-300"
      style={{
        marginRight: showChat && !isMobile ? `${chatWidth}px` : "0px",
      }}
    >
      {/* Download Banner */}
      <DownloadBanner />
      {/* Navbar - Full width at top */}
      <Navbar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        isMobile={isMobile}
        onChatClick={() => setShowChat((prev) => !prev)}
        chatOpen={showChat}
      />
      {/* Main Layout: Sidebar + Content */}
      <div className="flex flex-1 overflow-hidden no-scrollbar">
        {/* Sidebar - Hidden on mobile, shown via Drawer */}
        <Sidebar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          isMobile={isMobile}
          showSidebar={showSidebar}
          setShowSidebar={setShowSidebar}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-background p4 pb-12 md:pb-0 appscroll no-scrollbar">
          <Outlet />
        </main>
      </div>
      {/* Bottom Navigation - Mobile Only */}
      {isMobile && (
        <BottomNav
          onMenuClick={() => setShowSidebar(true)}
          onChatClick={() => setShowChat((prev) => !prev)}
          closeAll={closeAll}
          isSomethingOpen={isSomethingOpen}
        />
      )}
      {/* Modals */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
      <AppDownloadPopup
        isOpen={isAppModalOpen}
        onClose={() => setIsAppModalOpen(false)}
      />{" "}
      {/* Chat Drawer */}
      <ChatProvider token={cleanToken} enabled={showChat}>
        <ChatSidebar
          open={showChat}
          onClose={() => setShowChat(false)}
          collapsed={chatCollapsed}
          onToggleCollapse={() => setChatCollapsed((prev) => !prev)}
        />
      </ChatProvider>
    </div>
  );
}

export default DashboardLayout;
