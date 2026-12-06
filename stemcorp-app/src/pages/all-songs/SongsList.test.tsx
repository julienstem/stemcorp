import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import SongsListWithSelector from "./SongsList";
import { MusicType, type Music } from "../../type/musicType";

const useMusicMock = vi.fn();

vi.mock("../../context/useMusic", () => ({
  useMusic: () => useMusicMock(),
}));

const album: Music = {
  title: "SERAPHIN",
  coverUrl: "/seraphin.jpg",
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

const single: Music = {
  title: "True Religion",
  coverUrl: "/true-religion.jpg",
  platforms: {
    spotify: "",
    appleMusic: "",
    deezer: "",
    youtube: "",
    soundcloud: "",
  },
  type: MusicType.SINGLE,
  releaseDate: "2026-10-23",
  tracks: [],
  available: true,
};

describe("SongsListWithSelector", () => {
  beforeEach(() => {
    useMusicMock.mockReturnValue({
      loading: false,
      musics: new Map([
        [MusicType.ALBUM, [album]],
        [MusicType.EP, []],
        [MusicType.SINGLE, [single]],
      ]),
    });
  });

  it("filtre les sorties par catégorie", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <SongsListWithSelector />
      </MemoryRouter>,
    );

    expect(screen.getByText("SERAPHIN")).toBeInTheDocument();
    expect(screen.getByText("True Religion")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "EP" }));

    expect(screen.getByText("Aucun titre trouvé.")).toBeInTheDocument();
  });
});
