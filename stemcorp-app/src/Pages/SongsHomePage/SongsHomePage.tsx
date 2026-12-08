import { useEffect, useState } from "react";
import "./SongsHomePage.css";
import Song from "../../Components/Song/Song";
import MusicLoader from "../../Utils/SongLoader";
import type { Music } from "../../Type/MusicType";
import ScrollToTopButton from "../../Components/ScrollToTop/ScrollToTopButton";

function SongsPage() {
  const [loadedSongs, setLoadedSongs] = useState<Music[]>([]);

  useEffect(() => {
    MusicLoader().then((songs) => setLoadedSongs(songs));
  }, []);

  return (
    <>
      <div className="songs-list">
        {loadedSongs.map((song: Music) => (
          <Song
            key={song.title}
            title={song.title}
            coverUrl={song.coverUrl}
            type={song.type}
          />
        ))}
      </div>
      <ScrollToTopButton />
    </>
  );
}

export default SongsPage;
