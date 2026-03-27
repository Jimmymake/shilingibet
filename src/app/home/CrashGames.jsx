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
import KaGameCard from "../../component/home/games/KaGameCard";
import BgamingCard from "../../component/home/games/BgamingCard";

import { crashgametwo } from "../../utils/gamesArrangement";

import {
  useGames,
  useImoonGames,
  useElbetGames,
  useGetTurboGames,
  useGetBgaming,
  useGetKAGames,
} from "../../hooks/useGames";

function CrashGames() {
  // Default to empty arrays to prevent "not iterable" errors
  const { games: spribeGames = [] } = useGames();
  const { imoonGames = [] } = useImoonGames();
  const { elbetGames = [] } = useElbetGames();
  const { turboGames = [] } = useGetTurboGames();
  const { Bgaming = [] } = useGetBgaming();
  const { kaGames = [] } = useGetKAGames();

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

  /* Match games from crashgametwo arrangement */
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

        default:
          return null;
      }
    },
    [spribeGames, imoonGames, turboGames, elbetGames]
  );

  /* KA Gaming: ONLY crash + arcade */
  const kaCrash = useMemo(() => {
    return kaGames.filter(
      (g) => g.gameType === "crash" || g.gameType === "arcade"
    );
  }, [kaGames]);

  /* BGaming: ONLY casual */
  const bgamingCasual = useMemo(() => {
    return Bgaming.filter((g) => g.category?.toLowerCase() === "casual").map(
      (g) => ({
        provider: "bgaming",
        title: g.title,
        identifier: g.identifier,
        image: g.image,
      })
    );
  }, [Bgaming]);

  /* FINAL LIST - Games from crashgametwo first, then others */
  const combinedGames = useMemo(() => {
    // Get games in crashgametwo order
    const orderedCrash = crashgametwo
      .map((cfg) => matchGame(cfg))
      .filter(Boolean);

    // Get elbet aliases used in crashgametwo to avoid duplicates
    const usedElbetAliases = crashgametwo
      .filter((cfg) => cfg.provider === "elbet")
      .map((cfg) => cfg.gameName.toLowerCase());

    // Filter out elbet games that are already in orderedCrash
    const remainingElbet = elbetGames.filter(
      (g) => !usedElbetAliases.includes(g.GameAlias?.toLowerCase())
    );

    return [
      ...orderedCrash, // Priority ordered games from crashgametwo
      ...remainingElbet, // remaining elbet crash
      ...kaCrash, // ka crash + arcade
      ...bgamingCasual, // bgaming casual only
    ];
  }, [matchGame, elbetGames, kaCrash, bgamingCasual]);

  /* Search */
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

  /* Render the correct card based on game type */
  const renderGameCard = (game, idx) => {
    // Elbet games
    if (game.GameID) {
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

    // Turbo games
    if (game.provider === "turbo") {
      return (
        <TurboCard
          key={`turbo-${game.gameAlias}-${idx}`}
          src={game.image}
          gameAlias={game.gameAlias}
        />
      );
    }

    // BGaming games
    if (game.provider === "bgaming") {
      return (
        <BgamingCard
          key={`bgaming-${game.identifier}-${idx}`}
          title={game.title}
          identifier={game.identifier}
        />
      );
    }

    // Spribe games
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

    // Imoon games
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

    // KA Games (default)
    if (game.gameId && game.iconURLPrefix) {
      return (
        <KaGameCard
          key={`ka-${game.gameId}-${idx}`}
          title={game.gameName}
          image={game.iconURLPrefix}
          gameId={game.gameId}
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
          placeholder="Search crash games..."
          onSearchChange={(val) => {
            setSearchTerm(val);
            setDisplayCount(isMobile ? 12 : 14);
          }}
        />

        <section className="py-4 rounded">
          {filteredGames.length > 0 ? (
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-3">
              {/* ALWAYS first */}
              <AviatrixBetsCard src="/aviatrix.png" />

              {filteredGames
                .slice(0, displayCount)
                .map((game, idx) => renderGameCard(game, idx))}
            </div>
          ) : (
            <div className="text-center text-[rgb(151,137,205)]/90 text-sm mt-10">
              No crash games found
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

export default CrashGames;
