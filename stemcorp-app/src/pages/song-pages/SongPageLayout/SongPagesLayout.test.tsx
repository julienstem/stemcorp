import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { MusicType, type Music } from "../../../type/musicType";
import { SongPagesLayout } from "./SongPagesLayout";

vi.mock("../../../components/tracklist-card/TracklistCard", () => ({
  default: () => null,
}));

describe("SongPagesLayout", () => {
  const song: Music = {
    title: "Bodybag",
    coverUrl: "/covers/twin-activity.jpg",
    platforms: {
      spotify: "",
      appleMusic: "",
      deezer: "",
      youtube: "",
      soundcloud: "",
    },
    type: MusicType.SINGLE,
    releaseDate: "2026-01-01",
    tracks: [{ name: "Bodybag", fileUrl: "", lyrics: "" }],
    available: true,
  };

  it.each([
    [MusicType.ALBUM, "seraphin"],
    [MusicType.EP, "twin activity"],
  ] as const)("links a track page back to its %s", (type, slug) => {
    render(
      <MemoryRouter>
        <SongPagesLayout
          song={song}
          parentProject={{ title: slug.toUpperCase(), type }}
        />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("link", { name: new RegExp(slug, "i") }),
    ).toHaveAttribute("href", `/songs/${type.toLowerCase()}/${slug}`);
  });

  it("does not show a project link when the track has no parent project", () => {
    render(
      <MemoryRouter>
        <SongPagesLayout song={song} />
      </MemoryRouter>,
    );

    expect(
      screen.queryByRole("link", { name: /back to/i }),
    ).not.toBeInTheDocument();
  });
});
