import "./SongPagesDetail.css";
import { useParams } from "react-router-dom";
import { useEffect, useState, type CSSProperties } from "react";
import { SongPagesLayout } from "../SongPageLayout/SongPagesLayout";
import { MusicType, type Music } from "../../../Type/MusicType";
import { formatTrackName } from "../../../Utils/Formatter";
import {
  extractCoverPalette,
  type CoverPalette,
} from "../../../Utils/CoverPalette";
import { useTranslation } from "react-i18next";
import { useMusic } from "../../../Context/MusicContext/UseMusic";

type SongPageStyle = CSSProperties & Record<`--${string}`, string>;

function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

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

  const targetTitle = title ? slugify(title) : undefined;
  let song: Music | undefined = undefined;
  let parentProject: Music | undefined;
  if (!parentTitle || !parentType) {
    song = musicContext.musics.get(getMusicType(type))?.find((m) => {
      return slugify(m.title) === targetTitle;
    });
  } else {
    const targetParentTitle = slugify(parentTitle);
    const parent = musicContext.musics
      .get(getMusicType(parentType))
      ?.find((m) => {
        return slugify(m.title) === targetParentTitle;
      });
    if (!parent) {
      return songNotFound();
    }
    parentProject = parent;
    const track = parent?.tracks.find((m) => {
      return slugify(formatTrackName(m.name)) === targetTitle;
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

  return <SongPageWithPalette song={song} parentProject={parentProject} />;
}

interface SongPageWithPaletteProps {
  song: Music;
  parentProject?: Music;
}

function SongPageWithPalette({
  song,
  parentProject,
}: SongPageWithPaletteProps) {
  const [paletteState, setPaletteState] = useState<{
    coverUrl: string;
    palette: CoverPalette;
  } | null>(null);
  const palette =
    paletteState?.coverUrl === song.coverUrl ? paletteState.palette : null;

  useEffect(() => {
    if (!song.coverUrl) {
      return;
    }

    let active = true;
    const image = new Image();
    image.onload = () => {
      const extractedPalette = extractCoverPalette(image);
      if (!active) {
        return;
      }
      if (!extractedPalette) {
        console.warn(
          `Could not extract a color palette from "${song.coverUrl}".`,
        );
        return;
      }
      setPaletteState({ coverUrl: song.coverUrl, palette: extractedPalette });
    };
    image.onerror = (error) => {
      if (active) {
        console.warn(`Could not load song cover "${song.coverUrl}".`, error);
      }
    };
    image.src = song.coverUrl;

    return () => {
      active = false;
      image.onload = null;
      image.onerror = null;
    };
  }, [song.coverUrl]);

  const style: SongPageStyle | undefined = palette
    ? {
        "--color-accent": palette.accent,
        "--color-accent-hover": palette.accentHover,
        "--color-accent-strong": palette.accentStrong,
        "--color-accent-soft": palette.accentSoft,
        "--color-accent-glow": palette.accentGlow,
        "--song-background-start": palette.backgroundStart,
        "--song-background-end": palette.backgroundEnd,
      }
    : undefined;

  return (
    <div className="song-pages-detail" style={style}>
      <SongPagesLayout song={song} parentProject={parentProject} />
    </div>
  );
}
