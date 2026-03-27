import { useState, useEffect, useMemo, useCallback } from "react";

import GameCategories from "../../component/home/GameCategories";
import GameSearchBar from "../../component/home/GameSearchBar";
import LoadMoreGames from "../../component/home/games/LoadMoreGames";
import Footer from "../../component/Footer";

import AviatrixBetsCard from "../../component/home/games/AviatrixBetsCard";
import SpribeBetsCard from "../../component/home/games/SpribeBetsCard";
import BetsCard from "../../component/home/games/BetsCard";
import TurboCard from "../../component/home/games/TurboCard";
import ElbetBetsCard from "../../component/home/games/ElbetBetsCard";
import BgamingCard from "../../component/home/games/BgamingCard";

import { popularGames } from "../../utils/gamesArrangement";

import {
  useGames,
  useImoonGames,
  useElbetGames,
  useGetTurboGames,
  useGetBgaming,
} from "../../hooks/useGames";

function Popular() {
  const { games: spribeGames = [] } = useGames();
  const { imoonGames = [] } = useImoonGames();
  const { elbetGames = [] } = useElbetGames();
  const { turboGames = [] } = useGetTurboGames();
  const { Bgaming = [] } = useGetBgaming();

  const [searchTerm, setSearchTerm] = useState("");
  const [displayCount, setDisplayCount] = useState(14);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      const nowMobile = window.innerWidth < 768;
      setIsMobile(nowMobile);
      setDisplayCount(nowMobile ? 12 : 14);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const matchGame = useCallback(
    (cfg) => {
      switch (cfg.provider) {
        case "spribe": {
          const spribeGame = spribeGames?.find(
            (g) => g.title?.toLowerCase() === cfg.gameName.toLowerCase()
          );
          return spribeGame ? { ...spribeGame, provider: "spribe" } : null;
        }

        case "imoon": {
          const imoonGame = imoonGames?.find(
            (g) => String(g.gameId).toLowerCase() === cfg.gameName.toLowerCase()
          );
          return imoonGame ? { ...imoonGame, provider: "imoon" } : null;
        }

        case "turbo": {
          const turboGame = turboGames?.find(
            (g) => g.gameAlias?.toLowerCase() === cfg.gameName.toLowerCase()
          );
          return turboGame ? { ...turboGame, provider: "turbo" } : null;
        }

        case "elbet": {
          const elbetGame = elbetGames?.find(
            (g) => g.GameAlias?.toLowerCase() === cfg.gameName.toLowerCase()
          );
          return elbetGame ? { ...elbetGame, provider: "elbet" } : null;
        }

        case "aviatrix": {
          return { provider: "aviatrix", gameName: cfg.gameName };
        }

        case "bgaming": {
          const bgamingGame = Bgaming?.find(
            (g) => g.identifier?.toLowerCase() === cfg.gameName.toLowerCase()
          );
          return bgamingGame ? { ...bgamingGame, provider: "bgaming" } : null;
        }

        default:
          return null;
      }
    },
    [spribeGames, imoonGames, turboGames, elbetGames, Bgaming]
  );

  const combinedGames = useMemo(() => {
    return popularGames.map((cfg) => matchGame(cfg)).filter(Boolean);
  }, [matchGame]);

  const filteredGames = useMemo(() => {
    if (!searchTerm) return combinedGames;

    return combinedGames.filter((g) =>
      (g.title || g.GameName || g.gameName || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [combinedGames, searchTerm]);

  const handleLoadMore = () => {
    setDisplayCount((prev) => prev + (isMobile ? 12 : 16));
  };

  const renderGameCard = (game, idx) => {
    if (game.provider === "aviatrix") {
      return <AviatrixBetsCard key={`aviatrix-${idx}`} src="/aviatrix.png" />;
    }

    if (game.provider === "elbet") {
      return (
        <ElbetBetsCard
          key={`elbet-${game.GameID}-${idx}`}
          src={game.GameImageUrl}
          gameName={game.GameName}
          gameAlias={game.GameAlias}
          gameID={game.GameID}
        />
      );
    }

    if (game.provider === "turbo") {
      return (
        <TurboCard
          key={`turbo-${game.gameAlias}-${idx}`}
          src={game.image}
          gameAlias={game.gameAlias}
        />
      );
    }

    if (game.provider === "spribe") {
      return (
        <SpribeBetsCard
          key={`spribe-${game._id}-${idx}`}
          title={game.title}
          src={game.image}
          gameName={game.title}
          gameID={game._id}
        />
      );
    }

    if (game.provider === "imoon") {
      return (
        <BetsCard
          key={`imoon-${game.gameId}-${idx}`}
          title={game.title}
          src={game.image}
          gameID={game.gameId}
        />
      );
    }

    if (game.provider === "bgaming") {
      return (
        <BgamingCard
          key={`bgaming-${game.identifier}-${idx}`}
          title={game.title}
          identifier={game.identifier}
          image={game.image}
        />
      );
    }

    return null;
  };

  return (
    <>
      <GameCategories />

      <div className="p-4">
        <GameSearchBar
          showSort={false}
          showProvider={false}
          placeholder="Search popular games..."
          onSearchChange={(val) => {
            setSearchTerm(val);
            setDisplayCount(isMobile ? 12 : 14);
          }}
        />

        <section className="py-4 rounded">
          {filteredGames.length > 0 ? (
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-3">
              {filteredGames
                .slice(0, displayCount)
                .map((game, idx) => renderGameCard(game, idx))}
            </div>
          ) : (
            <div className="text-center text-[rgb(151,137,205)]/90 text-sm mt-10">
              No popular games found
            </div>
          )}
        </section>

        {filteredGames.length > displayCount && (
          <LoadMoreGames onClick={handleLoadMore} />
        )}
      </div>

      <Footer />
    </>
  );
}

export default Popular;
