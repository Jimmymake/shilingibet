import { lazy, Suspense, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

// Loading fallback component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen bg-[#0d0d0d]">
    <div className="w-8 h-8 border-2 border-[#f9ce36] border-t-transparent rounded-full animate-spin"></div>
  </div>
);

// Critical path - load immediately (homepage needs these)
import DashboardLayout from "./app/home/DashboardLayout";
import Homepage from "./app/home/Homepage";
import VerifyOtp from "./app/auth/VerifyOtp";

// Lazy load all other routes
const Login = lazy(() => import("./app/auth/Login"));
const Register = lazy(() => import("./app/auth/Register"));
const ForgotPassword = lazy(() => import("./app/auth/ForgotPassword"));
const ResetPassword = lazy(() => import("./app/auth/ResetPassword"));

// Game launchers - lazy load as they're accessed on demand
const ImoonPlayGame = lazy(() => import("./app/home/Games/ImoonPlayGame"));
const PlayGame = lazy(() => import("./app/home/Games/PlayGame"));
const LaunchTurboGame = lazy(() => import("./app/home/Games/LaunchTurboGames"));
const LaunchElbetGame = lazy(() => import("./app/home/Games/LaunchElbetGame"));
const LaunchAviatrix = lazy(() => import("./app/home/Games/LaunchAviatrix"));
const LaunchBgGaming = lazy(() => import("./app/home/Games/LaunchBgGaming"));
const LaunchSports = lazy(() => import("./app/home/Games/LaunchSports"));
const LaunchKaGame = lazy(() => import("./app/home/Games/LaunchKaGame"));

// Dashboard sub-pages - lazy load
const ViewAllGames = lazy(() => import("./app/home/ViewAllGames"));
const Profile = lazy(() => import("./app/profile/Profile"));
const PaymentView = lazy(() => import("./app/payment/PaymentView"));
const WithdrawView = lazy(() => import("./app/payment/WithdrawView"));
const HistoryPage = lazy(() => import("./app/profile/History"));
const ReferAndEarn = lazy(() => import("./app/profile/ReferAndEarn"));
const RedeemBonus = lazy(() => import("./app/profile/ReedemBonus"));
const Deposit = lazy(() => import("./app/home/payment/Deposit"));
const Withdraw = lazy(() => import("./app/home/payment/Withdraw"));

// Casino section - lazy load
const CasinoLayout = lazy(() => import("./app/home/CasinoLayout"));
const Aviator = lazy(() => import("./app/home/Aviator"));
const Slots = lazy(() => import("./app/home/Slots"));
const CrashGames = lazy(() => import("./app/home/CrashGames"));
const Popular = lazy(() => import("./app/home/Popular"));
const Roulette = lazy(() => import("./app/home/Roulette"));
const Casino = lazy(() => import("./app/home/Casino"));
const Spins = lazy(() => import("./app/home/Spins"));

function App() {
 // Disable right-click context menu globally
  // useEffect(() => {
  //   const handleContextMenu = (e) => {
  //     e.preventDefault();
  //   };

  //   document.addEventListener("contextmenu", handleContextMenu);
  //   return () => document.removeEventListener("contextmenu", handleContextMenu);
  // }, []);

  if (localStorage.getItem("user") === "undefined") {
    localStorage.removeItem("user");
  }
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset" element={<ResetPassword />} />
        <Route path="imoon/:gameID" element={<ImoonPlayGame />} />
        <Route path="/verify" element={<VerifyOtp />} />
        <Route path="playGame/:gameAlias" element={<PlayGame />} />
        <Route path="turbo/:gameAlias" element={<LaunchTurboGame />} />
        <Route path="elbet/:gameAlias/:gameID" element={<LaunchElbetGame />} />
        <Route path="/bgaming/:identifier" element={<LaunchBgGaming />} />
        <Route path="/kagaming/:gameId" element={<LaunchKaGame />} />
        <Route path="aviatrix" element={<LaunchAviatrix />} />
        <Route path="sports" element={<LaunchSports />} />
        <Route path="/" element={<DashboardLayout />}>
          <Route path="viewAll/:provider" element={<ViewAllGames />} />
          <Route path="/profile" element={<Profile />} />
          <Route index element={<Homepage />} />
          <Route path="/callback/:id" element={<PaymentView />} />
          <Route path="/withdraw/callback/:id" element={<WithdrawView />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/redeem" element={<RedeemBonus />} />
          <Route path="/deposit" element={<Deposit />} />
          <Route path="/withdraw" element={<Withdraw />} />
          <Route path="/refer" element={<ReferAndEarn />} />
          <Route path="/casino" element={<CasinoLayout />}>
            <Route path="slots" element={<Slots />} />
            <Route path="popular" element={<Popular />} />
            <Route path="crash" element={<CrashGames />} />
            <Route path="roulette" element={<Roulette />} />
            <Route path="casino" element={<Casino />} />
            <Route path="spins" element={<Spins />} />
          </Route>
          <Route path="aviator" element={<Aviator />} />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
