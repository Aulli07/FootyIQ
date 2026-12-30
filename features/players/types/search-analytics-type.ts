import { Player } from "@/shared/types/stats-schema";

export type PlayerAnalyticsType = {
  playerId: string;
  searchCount: number;
  viewCount: number;
}

export type PlayerFullAnalyticsType = Record<string, PlayerAnalyticsType>;

export type PlayerCombinedType = Player & {
  searchCount: number;
  viewCount: number;
};

export type PopularPlayerCardProps = {
  player: Player;
  searchCount: number;
}

