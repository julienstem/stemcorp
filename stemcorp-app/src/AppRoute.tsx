import { Routes, Route, Navigate } from "react-router-dom";
import SongsPage from "./Pages/SongsHomePage/SongsHomePage";
import SongPagesDetail from "./Pages/SongPages/SongPageDetails/SongPagesDetail";
import SongsListWithSelector from "./Pages/AllSongs/SongsList";
import ContactPage from "./Pages/ContactPage/ContactPage";
import { useMusic } from "./Context/MusicContext/UseMusic";
import getSongUrl from "./Utils/UrlManager";

function LatestReleaseRedirect() {
  const { latestRelease } = useMusic();

  if (!latestRelease) {
    return <Navigate to="/" replace />;
  }

  return (
    <Navigate
      to={getSongUrl(latestRelease.title, latestRelease.type)}
      replace
    />
  );
}

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<SongsPage />} />
      <Route path="/latest" element={<LatestReleaseRedirect />} />
      <Route path="/all-songs" element={<SongsListWithSelector />} />
      <Route path="/contact" element={<ContactPage />} />

      <Route
        path="/songs/:parentType?/:parentTitle?/:type/:title"
        element={<SongPagesDetail />}
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
