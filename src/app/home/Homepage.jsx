import { useMemo, useEffect, useState } from "react";
import { FaFire } from "react-icons/fa6";

import GameCategories from "../../component/home/GameCategories";
import CategoryHeader from "../../component/home/CategoryHeader";
import LeaderboardSection from "../../component/home/LeaderboardSection";
import Footer from "../../component/Footer";

import SpribeBetsCard from "../../component/home/games/SpribeBetsCard";

import { useGames } from "../../hooks/useGames";

import GameCategoryTabs from "../../component/home/GameCategoryTabs";

//  Media Query Hook

function useMediaQuery(query) {
  const getMatch = () =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false;

  const [matches, setMatches] = useState(getMatch);

  useEffect(() => {
    const media = window.matchMedia(query);
    const listener = () => setMatches(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [query]);

  return matches;
}

function Homepage({ chatOpen }) {
  const { games: spribeGames = [] } = useGames();

  const isMobile = useMediaQuery("(max-width: 767px)");
  const limit = isMobile ? 6 : 12;

  const [gamesPage, setGamesPage] = useState(0);

  useEffect(() => {
    setGamesPage(0);
  }, [limit]);

  //  Pagination helpers (CIRCULAR)

  const getMaxPage = (total) => Math.max(0, Math.ceil(total / limit) - 1);

  const nextPage = (page, total) => (page >= getMaxPage(total) ? 0 : page + 1);

  const prevPage = (page, total) => (page <= 0 ? getMaxPage(total) : page - 1);

  const paginate = (arr, page) => arr.slice(page * limit, page * limit + limit);

  //  All Spribe games with provider tag, Aviator first
  const allSpribeGames = useMemo(() => {
    const games = spribeGames.map((g) => ({ ...g, __provider: "spribe" }));
    // Sort to put Aviator first
    return games.sort((a, b) => {
      const aIsAviator = a.title?.toLowerCase() === "aviator";
      const bIsAviator = b.title?.toLowerCase() === "aviator";
      if (aIsAviator && !bIsAviator) return -1;
      if (!aIsAviator && bIsAviator) return 1;
      return 0;
    });
  }, [spribeGames]);

  const gridClass = `
  grid gap-3 transition-all duration-300
  ${chatOpen ? "grid-cols-2 md:grid-cols-4" : "grid-cols-3 md:grid-cols-6"}
`;

  return (
    <div>
      <GameCategories />
      <GameCategoryTabs />

      {/* ================= SPRIBE GAMES ================= */}
      <section className="px-2 pt-4">
        <CategoryHeader
          title="Games"
          icon={FaFire}
          provider="popular"
          onPrev={() => setGamesPage((p) => prevPage(p, allSpribeGames.length))}
          onNext={() => setGamesPage((p) => nextPage(p, allSpribeGames.length))}
          viewAllState={{ title: "Games", games: allSpribeGames }}
        />

        <div className={gridClass}>
          {paginate(allSpribeGames, gamesPage).map((g, idx) => (
            <SpribeBetsCard
              key={idx}
              title={g.title}
              src={g.image}
              gameID={g._id}
            />
          ))}
        </div>
      </section>

      {/* ================= LEADERBOARD ================= */}
      <LeaderboardSection />

      <Footer />
    </div>
  );
}

export default Homepage;
