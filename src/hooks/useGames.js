import { useMutation, useQuery } from "@tanstack/react-query";
import GameService from "../services/GameService";

const gameService = new GameService();

// Game lists rarely change - cache aggressively
const GAME_LIST_CACHE_CONFIG = {
  staleTime: 10 * 60 * 1000, // 10 minutes fresh
  gcTime: 60 * 60 * 1000, // 1 hour in cache
  refetchOnMount: false,
  refetchOnWindowFocus: false,
};

export function useGames() {
  const {
    data: games,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["games"],
    queryFn: gameService.getAllGames.bind(gameService),
    ...GAME_LIST_CACHE_CONFIG,
  });

  return { games, isLoading, error };
}
export function useGameSession() {
  const {
    mutate: launchGame,
    isPending: isLoading,
    error,
  } = useMutation({
    mutationFn: gameService.generateGameSession.bind(gameService),
  });

  return { launchGame, isLoading, error };
}
export function useImoonGames() {
  const {
    data: imoonGames,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["imoonGames"],
    queryFn: gameService.getAllImoonGames.bind(gameService),
    ...GAME_LIST_CACHE_CONFIG,
  });

  return { imoonGames, isLoading, error };
}
export function useLaunchImoonGame() {
  const {
    mutate: launchImoonGames,
    isPending: isLoading,
    error,
  } = useMutation({
    mutationFn: gameService.launchImoonGame.bind(gameService),
  });

  return { launchImoonGames, isLoading, error };
}

export function useElbetGames() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["elbet-games"],
    queryFn: gameService.getElbetGames.bind(gameService),
    ...GAME_LIST_CACHE_CONFIG,
  });

  return { elbetGames: data, isLoading, isError, error };
}

export function useLaunchElbetGame() {
  const {
    mutate: launchElbetGame,
    isPending: isLoading,
    error,
  } = useMutation({
    mutationFn: gameService.launchElbetGame.bind(gameService),
  });

  return { launchElbetGame, isLoading, error };
}
export function useGetTurboGames() {
  const {
    data: turboGames,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["turboGames"],
    queryFn: gameService.getTurboGames.bind(gameService),
    ...GAME_LIST_CACHE_CONFIG,
  });

  return { turboGames, isLoading, error };
}
export function useLaunchTurboGame() {
  const {
    mutate: launchTurbo,
    isPending: isLoading,
    error,
  } = useMutation({
    mutationFn: gameService.launchTurboGame.bind(gameService),
  });

  return { launchTurbo, isLoading, error };
}

export function useLaunchAviatrix() {
  return useQuery({
    queryKey: ["aviatrixGame"],
    queryFn: () => gameService.launchAviatrix(),
  });
}
export function useGetBgaming() {
  const { data = [], isPending: isLoading } = useQuery({
    queryKey: ["bgaming"],
    queryFn: gameService.bgaming.bind(gameService),
    ...GAME_LIST_CACHE_CONFIG,
  });
  return { Bgaming: data, isLoading };
}
export function useLaunchBgaming() {
  const { mutate: launchBgamingFn, isPending: isLoading } = useMutation({
    mutationFn: gameService.launchBgaming.bind(gameService),
  });

  return { launchBgamingFn, isLoading };
}
export function useGetKAGames() {
  const {
    data: kaGames = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["kaGames"],
    queryFn: gameService.getKAGames.bind(gameService),
    ...GAME_LIST_CACHE_CONFIG,
  });

  return { kaGames, isLoading, error };
}
export function useLaunchKaGame() {
  const { mutate: launchKaGameFn, isPending: isLoading } = useMutation({
    mutationFn: gameService.launchKAGame.bind(gameService),
  });

  return { launchKaGameFn, isLoading };
}

export async function getSportGames() {
  const userId = gameService.userId;
  try {
    const response = await fetch("https://backend.wekabet.bet/api/v1/sports/launch", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: userId,
        tenantId: "6943002589b5cc2e2cb52042",
      }),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(error?.message || "Something went wrong");
  }
}

export function useSportGames() {
  const {
    mutate: launchSport,
    isPending: isLoading,
    error,
  } = useMutation({ mutationFn: getSportGames });

  return { launchSport, isLoading, error };
}

export function useWagerLeaderboard() {
  const {
    data: leaderboard = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["wagerLeaderboard"],
    queryFn: gameService.getWagerLeaderboard.bind(gameService),
    staleTime: 5 * 60 * 1000, // 5 minutes fresh
    gcTime: 30 * 60 * 1000, // 30 minutes in cache
  });

  return { leaderboard, isLoading, error };
}

export function useUserBetProfile(userId) {
  const {
    data: profile,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["userBetProfile", userId],
    queryFn: () => gameService.getUserBetProfile(userId),
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  return { profile, isLoading, error };
}

export function useTopGames() {
  const {
    data: topGames = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["topGames"],
    queryFn: gameService.getTopGames.bind(gameService),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  return { topGames, isLoading, error };
}
