import { Link } from "react-router-dom";
import type { MusicType } from "../../Type/MusicType";
import getSongUrl from "../../Utils/UrlManager";
import "./Song.css";

type SongProps = {
  title: string;
  coverUrl: string;
  type: MusicType;
};

function Song({ title, coverUrl, type }: SongProps) {
  const pageUrl = getSongUrl(title, type);
  return (
    <div>
      <Link to={pageUrl} className="song-link" title={title}>
        <img src={coverUrl} alt={title} className="song-cover" />
      </Link>
    </div>
  );
}

export default Song;
