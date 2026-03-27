import Loader from "../../../component/Loader";
import DepositHeader from "../../../component/payments/DepositHeader";
import { useLaunchAviatrix } from "../../../hooks/useGames";

function LaunchAviatrix() {
  // ✅ fix: use data instead of launchAviatrix
  const { data, isLoading, error } = useLaunchAviatrix();

  if (isLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <Loader size={62} iconClass="text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen flex items-center justify-center text-red-500">
        Failed to launch Aviatrix game
      </div>
    );
  }

  const gameUrl = data?.url;

  if (!gameUrl) {
    return (
      <div className="h-screen flex items-center justify-center text-yellow-500">
        Game URL not found
      </div>
    );
  }

  return (
    <>
      <DepositHeader />
      <iframe
        src={gameUrl}
        className="w-full lg:h-[calc(100vh-3rem)] border-none h-[calc(100dvh-48px)]"
        title="Aviatrix Game"
        allowFullScreen
      />
    </>
  );
}

export default LaunchAviatrix;
