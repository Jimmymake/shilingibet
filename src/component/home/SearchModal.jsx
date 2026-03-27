import { useState, useMemo, useEffect } from "react";
import { Dialog } from "@headlessui/react";
import { XMarkIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import SpribeBetsCard from "./games/SpribeBetsCard";
import LoadMoreGames from "./games/LoadMoreGames";
import { useGames } from "../../hooks/useGames";
import { MdOutlineSportsSoccer } from "react-icons/md";

export default function SearchModal({ isOpen, onClose }) {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [displayCount, setDisplayCount] = useState(18);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setDisplayCount(mobile ? 12 : 18);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Providers - only Spribe
  const { games: spribeGames = [] } = useGames();

  // Merge games - only Spribe and Sports
  const allGames = useMemo(
    () => [
      // Sports (static entry)
      {
        title: "Sports",
        provider: "sports",
      },
      // Spribe games
      ...spribeGames.map((g) => ({
        title: g?.title,
        src: g?.image,
        provider: "spribe",
        gameID: g?.gameId,
        gameName: g?.title,
      })),
    ],
    [spribeGames]
  );

  // Partial search (all tokens must be in title)
  const norm = (s) =>
    String(s || "")
      .toLowerCase()
      .trim();
  const tokens = norm(query).split(/\s+/).filter(Boolean);
  const isSearching = tokens.length > 0;

  const filtered = useMemo(() => {
    if (!isSearching) return allGames;
    return allGames.filter((g) => {
      const title = norm(g.title);
      return tokens.every((t) => title.includes(t));
    });
  }, [allGames, tokens, isSearching]);

  const visible = isSearching ? filtered : filtered.slice(0, displayCount);

  const handleLoadMore = () => {
    setDisplayCount((prev) => prev + (isMobile ? 12 : 18));
  };

  // Navigate to the game's route then close modal
  const openGame = (game) => {
    let path;
    if (game.provider === "sports") {
      path = `/sports`;
    } else if (game.provider === "spribe") {
      path = `/playGame/${game.gameName}`;
    }
    if (path) {
      navigate(path);
      onClose?.();
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed z-50 inset-0">
      <div className="fixed inset-0 bg-background" aria-hidden="true" />
      <div className="fixed inset-0 flex flex-col">
        <Dialog.Panel className="w-full h-full bg-background flex flex-col">
          {/* Header */}
          <div className="flex justify-between items-center p-4 border-b border-secondary">
            <h2 className="text-lg sm:text-xl font-semibold text-textColor">
              Search Games
            </h2>
            <button
              onClick={onClose}
              className="bg-secondary p-2 rounded-full hover:bg-secondary/80 transition-colors"
              aria-label="Close search"
            >
              <XMarkIcon className="h-6 w-6 text-textColor cursor-pointer" />
            </button>
          </div>

          {/* Search */}
          <div className="p-4 bg-background">
            <div className="relative max-w-2xl mx-auto">
              <MagnifyingGlassIcon className="absolute left-4 top-3.5 h-5 w-5 text-primary" />
              <input
                type="text"
                className="w-full pl-12 pr-4 py-3 border-2 border-primary rounded-lg bg-secondary text-textColor placeholder-textColor/50 focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Search games..."
                value={query}
                onChange={(e) => {
                  const val = e.target.value;
                  setQuery(val);
                  if (!val) setDisplayCount(isMobile ? 12 : 18);
                }}
                autoFocus
              />
            </div>
          </div>

          {/* Results */}
          <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-4 bg-background">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 mb-4">
              {visible.length > 0 ? (
                visible.map((game, idx) => (
                  <div
                    key={`${game.provider}-${
                      game.gameID || game.gameName || game.title
                    }-${idx}`}
                    onClick={() => openGame(game)}
                    className="cursor-pointer"
                  >
                    {game.provider === "sports" ? (
                      <div className="relative rounded-xl overflow-hidden aspect-square bg-gradient-to-br from-green-600 to-green-800 flex flex-col items-center justify-center">
                        <MdOutlineSportsSoccer className="text-white text-4xl mb-2" />
                        <span className="text-white text-xs font-bold">Sports</span>
                      </div>
                    ) : game.provider === "spribe" ? (
                      <SpribeBetsCard
                        title={game.title}
                        gameName={game.gameName}
                        src={game.src}
                      />
                    ) : null}
                  </div>
                ))
              ) : (
                <p className="text-textColor col-span-full text-center py-8">
                  {isSearching
                    ? `No matches for "${query}".`
                    : "No games available."}
                </p>
              )}
            </div>

            {/* Load more (only when not searching) */}
            {!isSearching && filtered.length > displayCount && (
              <div className="flex justify-center pb-4">
                <LoadMoreGames onClick={handleLoadMore} />
              </div>
            )}
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
