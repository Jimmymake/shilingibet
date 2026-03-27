import { useState, useEffect, useMemo } from "react";
import GameCategories from "../../component/home/GameCategories";
import Footer from "../../component/Footer";
import { useGetBgaming, useGetKAGames } from "../../hooks/useGames";
import GameSearchBar from "../../component/home/GameSearchBar";
import LoadMoreGames from "../../component/home/games/LoadMoreGames";
import BgamingCard from "../../component/home/games/BgamingCard";
import KaGameCard from "../../component/home/games/KaGameCard";

function Casino() {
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

  // 🎯 FILTER RULES
  // BGAMING: category ∈ ["cards","dice","exclusive","scratch"]
  // KA GAMING: gameType == "fish"
  const combinedGames = useMemo(() => {
    const allowedBgamingCategories = ["cards", "dice", "exclusive", "scratch"];

    const normalizedBgaming = Bgaming.filter((g) =>
      allowedBgamingCategories.includes(g?.category?.toLowerCase())
    ).map((g) => ({
      provider: "bgaming",
      title: g?.title,
      identifier: g?.identifier,
    }));

    const normalizedKaFish = kaGames
      .filter((g) => g.gameType?.toLowerCase() === "fish")
      .map((g) => ({
        provider: "kagaming",
        title: g?.gameName,
        image: g?.iconURLPrefix,
        gameId: g?.gameId,
      }));

    return [...normalizedBgaming, ...normalizedKaFish];
  }, [Bgaming, kaGames]);

  // 🔍 Search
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
          placeholder="Search casino games..."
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

                return null;
              })}
            </div>
          ) : (
            <div className="text-center text-[rgb(151,137,205)]/90 text-sm mt-10">
              No casino games found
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

export default Casino;
