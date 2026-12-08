import { StrictMode } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import SongsListWithSelector from "./SongsList";
import { MusicType, type Music } from "../../Type/MusicType";
import { MusicProvider } from "../../Context/MusicContext/MusicContext";

const { musicLoaderMock } = vi.hoisted(() => ({
  musicLoaderMock: vi.fn(),
}));

vi.mock("../../Utils/SongLoader", () => ({
  default: musicLoaderMock,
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

const ep: Music = {
  title: "Twin Activity",
  coverUrl: "/twin-activity.jpg",
  platforms: {
    spotify: "",
    appleMusic: "",
    deezer: "",
    youtube: "",
    soundcloud: "",
  },
  type: MusicType.EP,
  releaseDate: "2025-01-01",
  tracks: [],
  available: true,
};

describe("SongsListWithSelector", () => {
  beforeEach(() => {
    musicLoaderMock.mockResolvedValue([album, ep, single]);
  });

  it("n'affiche pas de doublons sous StrictMode et filtre chaque catégorie", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <StrictMode>
          <MusicProvider>
            <SongsListWithSelector />
          </MusicProvider>
        </StrictMode>
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole("heading", { name: "SERAPHIN" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading")).toHaveLength(3);
    expect(screen.getAllByRole("heading", { name: "SERAPHIN" })).toHaveLength(
      1,
    );

    await user.click(screen.getByRole("button", { name: "EP" }));
    expect(
      screen.getByRole("heading", { name: "Twin Activity" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading")).toHaveLength(1);

    await user.click(screen.getByRole("button", { name: "Album" }));
    expect(
      screen.getByRole("heading", { name: "SERAPHIN" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading")).toHaveLength(1);

    await user.click(screen.getByRole("button", { name: "Single" }));
    expect(
      screen.getByRole("heading", { name: "True Religion" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading")).toHaveLength(1);
  });
});
