import { Media } from '../types';

export const mockMovies: Media[] = [
  {
    id: 19404,
    title: "Dilwale Dulhania Le Jayenge",
    rating: 8.6,
    overview: "Raj is a rich, carefree NRI. Simran is the daughter of a strict NRI father. Despite being betrothed to a man in Punjab, Simran falls in love with Raj during a trip to Europe. Raj follows her to India to win her family's heart.",
    poster: "https://image.tmdb.org/t/p/w500/tFbfCkS7q6g96wVoAu8kyr93iPm.jpg",
    banner: "https://image.tmdb.org/t/p/original/tFbfCkS7q6g96wVoAu8kyr93iPm.jpg",
    genre: [{ id: 10749, name: "Romance" }, { id: 18, name: "Drama" }, { id: 35, name: "Comedy" }]
  },
  {
    id: 48232,
    title: "Jab We Met",
    rating: 7.9,
    overview: "Aditya, a heartbroken tycoon on the verge of suicide, aimlessly boards a train. There, he meets Geet, a high-spirited Punjabi girl, and finds himself pulled into her crazy, colourful life.",
    poster: "https://image.tmdb.org/t/p/w500/nFnpQ0WaXYJszWR1P40ZF5sw0Tl.jpg",
    banner: "https://image.tmdb.org/t/p/original/nFnpQ0WaXYJszWR1P40ZF5sw0Tl.jpg",
    genre: [{ id: 10749, name: "Romance" }, { id: 35, name: "Comedy" }, { id: 18, name: "Drama" }]
  },
  {
    id: 185008,
    title: "Yeh Jawaani Hai Deewani",
    rating: 7.6,
    overview: "Kabir and Naina bond during a trekking trip. Before Naina can express her love, Kabir leaves India to pursue his career. They meet again years later at a friend's wedding and realize they still have feelings.",
    poster: "https://image.tmdb.org/t/p/w500/em39H81XLCDgXsI7V4IcBZseEO6.jpg",
    banner: "https://image.tmdb.org/t/p/original/em39H81XLCDgXsI7V4IcBZseEO6.jpg",
    genre: [{ id: 10749, name: "Romance" }, { id: 18, name: "Drama" }, { id: 35, name: "Comedy" }]
  },
  {
    id: 581387,
    title: "Kabir Singh",
    rating: 6.9,
    overview: "Kabir Singh, a brilliant yet rebellious medical student, falls in love with Preeti. However, when Preeti's father opposes their union, Kabir spirals into a self-destructive path of alcohol and drugs.",
    poster: "https://image.tmdb.org/t/p/w500/gCZ0RHifBxZGedde7WPWSgjpyZt.jpg",
    banner: "https://image.tmdb.org/t/p/original/gCZ0RHifBxZGedde7WPWSgjpyZt.jpg",
    genre: [{ id: 10749, name: "Romance" }, { id: 18, name: "Drama" }]
  },
  {
    id: 165607,
    title: "Aashiqui 2",
    rating: 7.2,
    overview: "Rahul, a singing sensation, falls in love with Aarohi, a bar singer. He decides to help her achieve her dream of becoming a famous singer, but his own career spirals out of control due to alcoholism.",
    poster: "https://image.tmdb.org/t/p/w500/lMblq8xcQIRRIVdaMg1XC283gU0.jpg",
    banner: "https://image.tmdb.org/t/p/original/hkuN8K3S3OlVtDYxTJhuhdw26jJ.jpg",
    genre: [{ id: 10749, name: "Romance" }, { id: 18, name: "Drama" }, { id: 10402, name: "Music" }]
  },
  {
    id: 264264,
    title: "2 States",
    rating: 7.0,
    overview: "Krish, a Punjabi boy, and Ananya, a Tamilian girl, fall in love while studying at IIM Ahmedabad. To get married, they must convince their culturally contrasting parents to approve of their relationship.",
    poster: "https://image.tmdb.org/t/p/w500/hrSAgSQsMHXmsd4tmdKUuyegwmx.jpg",
    banner: "https://image.tmdb.org/t/p/original/hrSAgSQsMHXmsd4tmdKUuyegwmx.jpg",
    genre: [{ id: 10749, name: "Romance" }, { id: 18, name: "Drama" }, { id: 35, name: "Comedy" }]
  },
  {
    id: 753232,
    title: "Shershaah",
    rating: 8.3,
    overview: "The life story of Indian Army Captain Vikram Batra, PVC, awardee, who rose to fame during the Kargil War, and his love story with Dimple Cheema.",
    poster: "https://image.tmdb.org/t/p/w500/mn1GYIQ1tvFuuu0YBNZBvrHyrkO.jpg",
    banner: "https://image.tmdb.org/t/p/original/mn1GYIQ1tvFuuu0YBNZBvrHyrkO.jpg",
    genre: [{ id: 10749, name: "Romance" }, { id: 18, name: "Drama" }, { id: 10752, name: "War" }]
  },
  {
    id: 127501,
    title: "Barfi!",
    rating: 8.1,
    overview: "Set in Darjeeling and Kolkata in the 1970s, the film narrates the story of Murphy 'Barfi' Bahadur, a mute and deaf man, and his relationships with two women, Shruti and Jhilmil.",
    poster: "https://image.tmdb.org/t/p/w500/5cJIx2zKjDoUtPSliou23xsReb1.jpg",
    banner: "https://image.tmdb.org/t/p/original/5cJIx2zKjDoUtPSliou23xsReb1.jpg",
    genre: [{ id: 10749, name: "Romance" }, { id: 18, name: "Drama" }, { id: 35, name: "Comedy" }]
  }
];

export const horrorMovies = mockMovies.slice(1).concat(mockMovies.slice(0, 1));
export const onlyOnNetflix = mockMovies.slice(2).concat(mockMovies.slice(0, 2));
export const trendingNow = mockMovies.slice(3).concat(mockMovies.slice(0, 3));
export const comedies = mockMovies.slice(4).concat(mockMovies.slice(0, 4));
export const top10 = mockMovies.slice(5).concat(mockMovies.slice(0, 5));
export const action = mockMovies.slice(6).concat(mockMovies.slice(0, 6));
export const scifi = mockMovies.slice(7).concat(mockMovies.slice(0, 7));
export const mystery = mockMovies;
export const animation = mockMovies;
export const drama = mockMovies;
