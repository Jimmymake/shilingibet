import { fetchAPI } from "../utils/FetchApi";
import BaseClass from "./BaseClass";

class GameService extends BaseClass {
  constructor() {
    super();
  }

  async getAllGames() {
    try {
      const res = await fetchAPI("spribe/getGames", "GET");
      return res?.data;
    } catch (error) {
      throw new Error(error?.message || "Unable to fetch all games");
    }
  }

  async generateGameSession({ game, userId }) {
    try {
      return await fetchAPI(
        "session/createGameSession",
        "POST",
        {
          userId,
          game,
        },
        this.token
      );
    } catch (error) {
      throw new Error(error?.message || "Unable to launch game session");
    }
  }
  async getAllImoonGames() {
    try {
      const res = await fetchAPI("imoon/getGames", "GET");

      return res?.data;
    } catch (error) {
      throw new Error(error?.message || "Unable to fetch Imoon games");
    }
  }

  async launchImoonGame({ gameID }) {
    const userID = this.user?.userId || this.user?.userID || this.userId;
    if (!userID) throw new Error("User not authenticated");

    try {
      const res = await fetchAPI(
        "imoon/launchGame",
        "POST",
        { gameId: gameID, userID },
        this.token
      );

      return res;
    } catch (error) {
      throw new Error(error?.message || "Failed to launch Imoon game");
    }
  }

  async getElbetGames() {
    try {
      const res = await fetchAPI("elbet/GetElbetGames", "GET");

      return res?.games;
    } catch (error) {
      throw new Error(error?.message || "Unable to fetch Imoon games");
    }
  }

  async launchElbetGame({ game, gameID }) {
    const data = { game, gameID };
    try {
      const res = await fetchAPI(
        "elbet/launch",
        "POST",
        {
          ...data,
        },
        this.token
      );

      return res;
    } catch (error) {
      throw new Error(error?.message || "Unable to fetch Elbet games");
    }
  }
  async getTurboGames() {
    try {
      const res = await fetchAPI("turbo/getGames", "GET");
      return res?.data?.games;
    } catch (error) {
      throw new Error(error?.message || "Unable to fetch Turbo games");
    }
  }
  async launchTurboGame({ game }) {
    try {
      const res = await fetchAPI(
        "turbo/launch",
        "POST",
        { game: game },
        this.token
      );

      return res;
    } catch (error) {
      throw new Error(error?.message || "Failed to launch Turbo game");
    }
  }

  // async createPlayerToken() {
  //   try {
  //     const res = await fetchAPI(
  //       "session/createPlayerToken",
  //       "POST",
  //       { game: "turbosports" },
  //       this.token
  //     );

  //     return res;
  //   } catch (error) {
  //     throw new Error(error?.message || "Failed to create turbo token");
  //   }
  // }

  async launchSportsbook() {
    try {
      const res = await fetch("https://backend.wekabet.bet/api/v1/sports/launch", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: this.userId,
          tenantId: "6943002589b5cc2e2cb52042",
        }),
      });

      const data = await res.json();
      return data;
    } catch (error) {
      throw new Error(error?.message || "Failed to launch Sportsbook");
    }
  }
  async launchAviatrix() {
    try {
      const res = await fetchAPI("aviatrix/game/url", "GET", null, this.token);
      return res;
    } catch (error) {
      throw new Error(error?.message || "Failed to launch Aviatrix game");
    }
  }
  async bgaming() {
    try {
      const json = await fetchAPI("bgaming/getBGames", "GET");
      return json?.data?.data || [];
    } catch (error) {
      throw new Error(error?.message || "Unable to fetch BGaming games");
    }
  }
  async launchBgaming({ identifier }) {
    const userId = this?.userId;

    if (!userId) throw new Error("User not authenticated");

    if (!identifier) throw new Error("Missing game identifier");

    try {
      const payload = { game: identifier, userId, isTest: false };

      return await fetchAPI("bgaming/launch", "POST", payload, this.token);
    } catch (error) {
      throw new Error(error?.message || "Unable to launch BGaming game");
    }
  }
  async getKAGames() {
    try {
      const res = await fetchAPI("kagaming/getGames", "GET");
      return res?.games || [];
    } catch (error) {
      throw new Error(error?.message || "Unable to fetch KA games");
    }
  }

  async launchKAGame({ gameId }) {
    if (!this.userId) throw new Error("User not authenticated");

    if (!gameId) throw new Error("Missing game identifier");

    try {
      const payload = { gameId, currency: "KES", userId: this.userId };

      return await fetchAPI("kagaming/launch", "POST", payload, this.token);
    } catch (error) {
      throw new Error(error?.message || "Unable to launch KA game");
    }
  }

  async getWagerLeaderboard() {
    try {
      const res = await fetchAPI("analytics/getWagerLeaderboard", "GET", null, this.token);
      return res?.data || [];
    } catch (error) {
      throw new Error(error?.message || "Unable to fetch leaderboard");
    }
  }

  async getUserBetProfile(userId) {
    try {
      const res = await fetchAPI(`analytics/getUserBetProfile?userId=${userId}`, "GET", null, this.token);
      return res?.data || null;
    } catch (error) {
      throw new Error(error?.message || "Unable to fetch user bet profile");
    }
  }

  async getTopGames() {
    try {
      const res = await fetchAPI("analytics/getTopGames", "GET", null, this.token);
      return res?.data || [];
    } catch (error) {
      throw new Error(error?.message || "Unable to fetch top games");
    }
  }
}
export default GameService;
