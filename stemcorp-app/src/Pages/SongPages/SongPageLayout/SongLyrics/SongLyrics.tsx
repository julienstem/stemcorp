import "./SongLyrics.css";
import { useTranslation } from "react-i18next";

interface SongLyricsProps {
  lyrics?: string;
}

export default function SongLyrics({ lyrics }: SongLyricsProps) {
  const { t } = useTranslation();

  if (!lyrics) {
    return <p className="no-lyrics">{t("song.noLyrics")}</p>;
  }

  return (
    <div className="lyrics-container">
      <h2>{t("song.lyrics")}</h2>
      <pre className="lyrics">{lyrics}</pre>
    </div>
  );
}
