import { Spin } from "antd";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useLaunchBgaming } from "../../../hooks/useGames";
import DepositHeader from "../../../component/payments/DepositHeader";
import Loader from "../../../component/Loader";

function LaunchBgGaming() {
  const [launchURL, setLaunchURL] = useState("");
  const { identifier } = useParams();

  const { launchBgamingFn, isLoading } = useLaunchBgaming();

  useEffect(() => {
    if (!identifier) return;

    launchBgamingFn(
      { identifier },
      {
        onSuccess: (data) => {
          const url = data?.data?.data?.game_url;

          if (url) {
            setLaunchURL(`${url}&t=${Date.now()}`);
          } else {
            console.error("Bgaming: missing game_url in response", data);
          }
        },
        onError: (err) => {
          console.error("Failed to launch Bgaming game:", err);
        },
      }
    );
  }, [identifier, launchBgamingFn]);

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center text-gray-600 text-lg">
        <Loader />
      </div>
    );
  }

  return (
    <>
      <DepositHeader />
      <iframe
        className="w-full h-[calc(100vh-56px)] border-none"
        style={{ height: "100vh", width: "100vw", border: "none" }}
        src={launchURL}
        title="Bgaming Game"
        allowFullScreen
      />
    </>
  );
}

export default LaunchBgGaming;
