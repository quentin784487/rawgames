export interface RawgGameDetailResponse {
  result: RawgGame;
}

export interface RawgGame {
    id: number;
    slug: string;
    name: string;
    name_original: string;
    description: string;
    metacritic: string | null;
    metacritic_platforms: [],
    released: string | null;
    tba: boolean;
    updated: string;
    background_image: string;
    background_image_additional: string;
    website: string | null;
    rating: number;
    rating_top: number;
    ratings: Rating[];
    reactions: Reaction[];
    added: number;
    added_by_status: AddedByStatus[];
    playtime: number;
    screenshots_count: number;
    movies_count: number;
    creators_count: number;
    achievements_count: number;
    parent_achievements_count: number;
    reddit_url: string | null;
    reddit_description: string | null;
    reddit_logo: string | null;
    reddit_count: number;
    twitch_count: number;
    youtube_count: number;
    reviews_text_count: number;
    ratings_count: number;
    suggestions_count: number;
    alternative_names: [],
    metacritic_url: string | null;
    parents_count: number;
    additions_count: number;
    game_series_count: number;
    user_game: string | null;
    reviews_count: number;
    saturated_color: string;
    dominant_color: string;
    parent_platforms: ParentPlatformWrapper[];
    platforms: PlatformWrapper[];
    stores: StoreWrapper[];
    developers: Developer[];
    genres: Genre[];
    tags: Tag[];
    publishers: Publisher[];
    esrb_rating: EsrbRating | null;
    clip: any | null;
    description_raw: string;
}

export interface Rating {
    id: number;
    title: string;
    count: number;
    percent: number;    
}

export interface Reaction {
    [key: string]: number;
}

export interface AddedByStatus {
    yet: number;
    owned: number;
    beaten: number;
    toplay: number;
    dropped: number;
    playing: number;
}

export interface ParentPlatformWrapper {
  platform: ParentPlatform;
}

export interface ParentPlatform {
  id: number;
  name: string;
  slug: string;
}

export interface PlatformWrapper {
  platform: Platform;
  released_at: string | null;
  requirements: any;
}

export interface Platform {
  id: number;
  name: string;
  slug: string;
  image: string | null;
  year_end: number | null;
  year_start: number | null;
  games_count: number;
  image_background: string;
}

export interface StoreWrapper {
  id: number;
  url: string;
  store: Store;
}

export interface Store {
  id: number;
  name: string;
  slug: string;
  domain: string;
  games_count: number;
  image_background: string;
}

export interface Developer {
  id: number;
  name: string;
  slug: string;
  games_count: number;
  image_background: string;
}

export interface Genre {
  id: number;
  name: string;
  slug: string;
  games_count: number;
  image_background: string;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
  language: string;
  games_count: number;
  image_background: string;
}

export interface Publisher {
  id: number;
  name: string;
  slug: string;
  games_count: number;
  image_background: string;
}

export interface EsrbRating {
  id: number;
  name: string;
  slug: string;
}