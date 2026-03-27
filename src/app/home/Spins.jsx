import { useState, useEffect, useMemo } from "react";
import GameCategories from "../../component/home/GameCategories";
import Footer from "../../component/Footer";
import { useGetBgaming, useGetKAGames, useImoonGames } from "../../hooks/useGames";
import GameSearchBar from "../../component/home/GameSearchBar";
import LoadMoreGames from "../../component/home/games/LoadMoreGames";
import BgamingCard from "../../component/home/games/BgamingCard";
import KaGameCard from "../../component/home/games/KaGameCard";
import BetsCard from "../../component/home/games/BetsCard";
import { spinsGames } from "../../utils/gamesArrangement";

function Spins() {
  const { Bgaming = [] } = useGetBgaming();
  const { kaGames = [] } = useGetKAGames();
  const { imoonGames = [] } = useImoonGames();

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

  const combinedGames = useMemo(() => {
    const games = [];

    spinsGames.forEach((cfg) => {
      switch (cfg.provider) {
        case "bgaming": {
          const game = Bgaming.find(
            (g) => g.identifier?.toLowerCase() === cfg.gameName.toLowerCase()
          );
          if (game) {
            games.push({
              provider: "bgaming",
              title: game.title,
              identifier: game.identifier,
            });
          }
          break;
        }
        case "kagaming": {
          const searchName = cfg.gameName.toLowerCase().replace(/\s+/g, "");
          const game = kaGames.find(
            (g) => {
              const gameName = (g.gameName || "").toLowerCase().replace(/\s+/g, "");
              return gameName === searchName || gameName.includes(searchName) || searchName.includes(gameName);
            }
          );
          if (game) {
            games.push({
              provider: "kagaming",
              title: game.gameName,
              image: game.iconURLPrefix,
              gameId: game.gameId,
            });
          }
          break;
        }
        case "imoon": {
          const game = imoonGames.find(
            (g) => String(g.gameId) === String(cfg.gameName)
          );
          if (game) {
            games.push({
              provider: "imoon",
              title: game.title,
              image: game.image,
              gameId: game.gameId,
            });
          }
          break;
        }
        default:
          break;
      }
    });

    return games;
  }, [Bgaming, kaGames, imoonGames]);

  const filteredGames = combinedGames.filter((game) =>
    game?.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleLoadMore = () =>
    setDisplayCount((prev) => prev + (isMobile ? 12 : 16));

  return (
    <>
      <GameCategories />

      <div className="p-4">
        <GameSearchBar
          showSort={false}
          showProvider={false}
          placeholder="Search spin games..."
          onSearchChange={(val) => {
            setSearchTerm(val);
            setDisplayCount(isMobile ? 12 : 14);
          }}
        />

        <section className="py-4 mb-2 rounded">
          {filteredGames.length > 0 ? (
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-3">
              {filteredGames.slice(0, displayCount).map((game, idx) => {
                if (game.provider === "bgaming") {
                  return (
                    <BgamingCard
                      key={`bgaming-${idx}`}
                      title={game.title}
                      identifier={game.identifier}
                    />
                  );
                }

                if (game.provider === "kagaming") {
                  return (
                    <KaGameCard
                      key={`kagaming-${idx}`}
                      title={game.title}
                      image={game.image}
                      gameId={game.gameId}
                    />
                  );
                }

                if (game.provider === "imoon") {
                  return (
                    <BetsCard
                      key={`imoon-${idx}`}
                      title={game.title}
                      src={game.image}
                      gameID={game.gameId}
                    />
                  );
                }

                return null;
              })}
            </div>
          ) : (
            <div className="text-center text-[rgb(151,137,205)]/90 text-sm mt-10">
              No spin games found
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

export default Spins;
