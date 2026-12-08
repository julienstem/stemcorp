import "./SongPagesDetail.css";
import { useParams } from "react-router-dom";
import { SongPagesLayout } from "../SongPageLayout/SongPagesLayout";
import { MusicType, type Music } from "../../../Type/MusicType";
import { formatTrackName } from "../../../Utils/Formatter";
import { useTranslation } from "react-i18next";
import { useMusic } from "../../../Context/MusicContext/UseMusic";

export default function SongPagesDetail() {
  const { parentType, parentTitle, type, title } = useParams<{
    parentType: string;
    parentTitle: string;
    type: string;
    title: string;
  }>();
  const musicContext = useMusic();
  const { t } = useTranslation();

  const songNotFound = () => {
    return (
      <div className="song-not-found">
        <h1>{t("song.notFound")}</h1>
      </div>
    );
  };

  const getMusicType = (type: string) => {
    switch (type) {
      case MusicType.ALBUM.toLowerCase():
        return MusicType.ALBUM;
      case MusicType.EP.toLowerCase():
        return MusicType.EP;
      case MusicType.SINGLE.toLowerCase():
        return MusicType.SINGLE;
      default:
        throw "Type incorecte : " + type;
    }
  };

  if (!type) {
    console.error("Type not found");
    return songNotFound();
  }

  let song: Music | undefined = undefined;
  let parentProject: Music | undefined;
  if (!parentTitle || !parentType) {
    song = musicContext.musics.get(getMusicType(type))?.find((m) => {
      return m.title.toLowerCase() === title?.toLowerCase();
    });
  } else {
    const parent = musicContext.musics
      .get(getMusicType(parentType))
      ?.find((m) => {
        return m.title.toLowerCase() === parentTitle?.toLowerCase();
      });
    if (!parent) {
      return songNotFound();
    }
    parentProject = parent;
    const track = parent?.tracks.find((m) => {
      return formatTrackName(m.name).toLowerCase() === title?.toLowerCase();
    });
    if (track) {
      song = {
        title: formatTrackName(track.name),
        coverUrl: parent.coverUrl,
        platforms: parent.platforms,
        type: MusicType.SINGLE,
        releaseDate: parent.releaseDate,
        tracks: [track],
        available: parent.available,
      };
    }
  }

  if (!song) {
    console.error("Song not found");
    return songNotFound();
  }

  return (
    <div className="song-pages-detail">
      <SongPagesLayout song={song} parentProject={parentProject} />
    </div>
  );
}
