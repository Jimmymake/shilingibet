import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import Loader from "../../../component/Loader";
import DepositHeader from "../../../component/payments/DepositHeader";
import { useLaunchKaGame } from "../../../hooks/useGames";

function LaunchKaGame() {
  const [launchURL, setLaunchURL] = useState("");
  const { gameId } = useParams();
  const { launchKaGameFn, isLoading } = useLaunchKaGame();

  useEffect(() => {
    if (!gameId) return;

    launchKaGameFn(
      { gameId },
      {
        onSuccess: (res) => {
          const url = res?.data?.launchURL;
          if (url) {
            setLaunchURL(`${url}&t=${Date.now()}`);
          } else {
            console.warn("No launch URL returned");
          }
        },
        onError: (err) => {
          console.error("Failed to launch KA game:", err);
        },
      }
    );
  }, [gameId, launchKaGameFn]);

  if (isLoading || !launchURL) {
    return (
      <div className="h-screen w-screen flex items-center justify-center text-gray-600 text-lg">
        <Loader size={65} />
      </div>
    );
  }

  return (
    <>
      <DepositHeader />
      <iframe
        src={launchURL}
        title="KA Game"
        allowFullScreen
        className="w-full lg:h-[calc(100vh-3rem)] border-none h-[calc(100dvh-48px)]"
        // style={{ height: "100vh", width: "100vw", border: "none" }}
      />
    </>
  );
}

export default LaunchKaGame;
