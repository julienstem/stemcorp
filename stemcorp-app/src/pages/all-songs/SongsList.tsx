import "./SongsList.css";

import SongCard from "../../components/song-card/SongCard";
import { MusicType } from "../../type/musicType";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useMusic } from "../../context/MusicContext/useMusic";

const SelectedType = {
  All: "All",
  Album: MusicType.ALBUM,
  Single: MusicType.SINGLE,
  EP: MusicType.EP,
} as const;

export type SelectedType = (typeof SelectedType)[keyof typeof SelectedType];

function SongsList({ currentType }: { currentType: SelectedType }) {
  const { loading, musics } = useMusic();
  const { t } = useTranslation();

  if (loading) {
    return <div className="loading">{t("common.loading")}</div>;
  }

  const filteredMusics =
    currentType === SelectedType.All
      ? Array.from(musics.values())
          .flat()
          .sort((a, b) => {
            const dateB = b?.releaseDate
              ? new Date(b.releaseDate).getTime()
              : 0;
            const dateA = a?.releaseDate
              ? new Date(a.releaseDate).getTime()
              : 0;
            return dateB - dateA;
          })
      : musics.get(currentType) || [];

  if (filteredMusics.length === 0) {
    return <div className="no-songs">{t("songs.noneFound")}</div>;
  }

  return (
    <div className="songs-grid">
      {filteredMusics.map((music) => (
        <SongCard key={music.title} song={music} />
      ))}
    </div>
  );
}

type TypeSelectorProps = {
  value: SelectedType;
  onChange: (type: SelectedType) => void;
};

function TypeSelector({ value, onChange }: TypeSelectorProps) {
  const { t } = useTranslation();

  return (
    <div className="type-selector">
      <button
        className={value === SelectedType.All ? "active" : ""}
        onClick={() => onChange(SelectedType.All)}
      >
        {t("filter.all")}
      </button>

      <button
        className={value === SelectedType.Album ? "active" : ""}
        onClick={() => onChange(SelectedType.Album)}
      >
        {t("filter.album")}
      </button>

      <button
        className={value === SelectedType.Single ? "active" : ""}
        onClick={() => onChange(SelectedType.Single)}
      >
        {t("filter.single")}
      </button>

      <button
        className={value === SelectedType.EP ? "active" : ""}
        onClick={() => onChange(SelectedType.EP)}
      >
        {t("filter.ep")}
      </button>
    </div>
  );
}

export default function SongsListWithSelector() {
  const [currentType, setCurrentType] = useState<SelectedType>(
    SelectedType.All,
  );

  return (
    <div className="songs-list-with-selector">
      <TypeSelector value={currentType} onChange={setCurrentType} />
      <SongsList currentType={currentType} />
    </div>
  );
}
