import { Routes, Route } from "react-router-dom";
import SongsPage from "./Pages/SongsHomePage/SongsHomePage";
import SongPagesDetail from "./Pages/SongPages/SongPageDetails/SongPagesDetail";
import SongsListWithSelector from "./Pages/AllSongs/SongsList";
import ContactPage from "./Pages/ContactPage/ContactPage";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<SongsPage />} />

      <Route path="/all-songs" element={<SongsListWithSelector />} />
      <Route path="/contact" element={<ContactPage />} />

      <Route
        path="/songs/:parentType?/:parentTitle?/:type/:title"
        element={<SongPagesDetail />}
      />

      <Route path="*" element={<SongsPage />} />
    </Routes>
  );
};
