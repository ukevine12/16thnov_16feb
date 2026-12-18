export interface Movie{
    id: number;
    title: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    vote_average: number;
    release_date: string;
}
export interface ContinueWatchingMovie extends Movie{
    episode: string;
    duration: string;
    progress: number;
}