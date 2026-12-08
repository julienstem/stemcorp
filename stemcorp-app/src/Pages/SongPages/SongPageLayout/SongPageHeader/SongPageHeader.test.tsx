import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { MusicType, type Music } from "../../../../Type/MusicType";
import SongPageHeader from "./SongPageHeader";

describe("SongPageHeader", () => {
  const song: Music = {
    title: "Bodybag",
    coverUrl: "/covers/bodybag.jpg",
    platforms: {
      spotify: "",
      appleMusic: "",
      deezer: "",
      youtube: "",
      soundcloud: "",
    },
    type: MusicType.SINGLE,
    releaseDate: "2026-01-01",
    tracks: [],
    available: true,
  };

  it("shows a link to the parent project and the track title", () => {
    render(
      <MemoryRouter>
        <SongPageHeader
          song={song}
          parentProject={{ title: "SERAPHIN", type: MusicType.ALBUM }}
        />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "Bodybag" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /seraphin/i })).toHaveAttribute(
      "href",
      "/songs/album/seraphin",
    );
  });
});
