import {
  doc,
  getDoc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase/firebase";

const getUserRef = (uid) => doc(db, "watchlists", uid);

const MAX_RECENTLY_VIEWED = 10;

// ==============================
// WATCHLIST
// ==============================

// Get user's watchlist
export const getWatchlist = async (uid) => {
  if (!uid) return [];

  const snapshot = await getDoc(getUserRef(uid));

  if (!snapshot.exists()) return [];

  const movies = snapshot.data().movies;

  return Array.isArray(movies) ? movies : [];
};

// Listen to watchlist updates
export const subscribeWatchlist = (uid, callback, onError) => {
  if (!uid) return () => {};

  return onSnapshot(
    getUserRef(uid),
    (snapshot) => {
      const movies = snapshot.exists() ? snapshot.data().movies || [] : [];

      callback(Array.isArray(movies) ? movies : []);
    },
    (error) => {
      console.error("Watchlist subscription error:", error);
      onError?.(error);
    },
  );
};

// Add or remove movie from watchlist
export const toggleWatchlist = async (uid, movie, mediaType = "movie") => {
  if (!uid || !movie?.id) {
    throw new Error("User or movie is missing");
  }

  const movieData = {
    id: movie.id,
    media_type: mediaType,
    title: movie.title || movie.name || "Untitled",
    poster_path: movie.poster_path || null,
    backdrop_path: movie.backdrop_path || null,
    vote_average: movie.vote_average || 0,
    release_date: movie.release_date || movie.first_air_date || null,
    overview: movie.overview || "",
  };

  const userRef = getUserRef(uid);

  const added = await runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(userRef);

    const movies = snapshot.exists() ? snapshot.data().movies || [] : [];

    const existingMovie = movies.some(
      (item) =>
        item.id === movieData.id && item.media_type === movieData.media_type,
    );

    const updatedMovies = existingMovie
      ? movies.filter(
          (item) =>
            !(
              item.id === movieData.id &&
              item.media_type === movieData.media_type
            ),
        )
      : [...movies, movieData];

    transaction.set(
      userRef,
      {
        userId: uid,
        movies: updatedMovies,
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );

    return !existingMovie;
  });

  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("watchlistUpdated"));
  }

  return added;
};

// ==============================
// RECENTLY VIEWED
// ==============================

// Get recently viewed movies
export const getRecentlyViewed = async (uid) => {
  if (!uid) return [];

  const snapshot = await getDoc(getUserRef(uid));

  if (!snapshot.exists()) return [];

  const movies = snapshot.data().recentlyViewed;

  return Array.isArray(movies) ? movies : [];
};

// Listen to recently viewed updates
export const subscribeRecentlyViewed = (uid, callback, onError) => {
  if (!uid) return () => {};

  return onSnapshot(
    getUserRef(uid),
    (snapshot) => {
      const movies = snapshot.exists()
        ? snapshot.data().recentlyViewed || []
        : [];

      callback(Array.isArray(movies) ? movies : []);
    },
    (error) => {
      console.error("Recently Viewed subscription error:", error);
      onError?.(error);
    },
  );
};

// Add movie to recently viewed
export const addRecentlyViewed = async (uid, movie, mediaType = "movie") => {
  if (!uid || !movie?.id) {
    throw new Error("User or movie is missing");
  }

  const movieData = {
    id: movie.id,
    media_type: mediaType,
    title: movie.title || movie.name || "Untitled",
    poster_path: movie.poster_path || null,
    backdrop_path: movie.backdrop_path || null,
    vote_average: movie.vote_average || 0,
    release_date: movie.release_date || movie.first_air_date || null,
    overview: movie.overview || "",
    viewedAt: Date.now(),
  };

  const userRef = getUserRef(uid);

  await runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(userRef);

    const recentMovies = snapshot.exists()
      ? snapshot.data().recentlyViewed || []
      : [];

    // Remove existing copy to avoid duplicates
    const filteredMovies = recentMovies.filter(
      (item) =>
        !(item.id === movieData.id && item.media_type === movieData.media_type),
    );

    // Add the latest visit at the beginning
    const updatedMovies = [movieData, ...filteredMovies].slice(
      0,
      MAX_RECENTLY_VIEWED,
    );

    transaction.set(
      userRef,
      {
        userId: uid,
        recentlyViewed: updatedMovies,
        recentlyViewedUpdatedAt: serverTimestamp(),
      },
      { merge: true },
    );
  });

  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("recentlyViewedUpdated"));
  }
};

// Clear recently viewed history
export const clearRecentlyViewed = async (uid) => {
  if (!uid) {
    throw new Error("User is missing");
  }

  const userRef = getUserRef(uid);

  await runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(userRef);

    transaction.set(
      userRef,
      {
        userId: uid,
        recentlyViewed: [],
        recentlyViewedUpdatedAt: serverTimestamp(),
      },
      { merge: true },
    );
  });

  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("recentlyViewedUpdated"));
  }
};
