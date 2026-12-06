import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import SongCard from "./SongCard";
import { MusicType, type Music } from "../../type/musicType";

describe("SongCard", () => {
  const song: Music = {
    title: "SERAPHIN",
    coverUrl: "/covers/seraphin.jpg",
    platforms: {
      spotify: "",
      appleMusic: "",
      deezer: "",
      youtube: "",
      soundcloud: "",
    },
    type: MusicType.ALBUM,
    releaseDate: "2026-01-01",
    tracks: [],
    available: true,
  };

  it("affiche la couverture et pointe vers la fiche", () => {
    render(
      <MemoryRouter>
        <SongCard song={song} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: "SERAPHIN" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "SERAPHIN" })).toHaveAttribute(
      "src",
      "/covers/seraphin.jpg",
    );
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/songs/album/seraphin",
    );
  });
});
