import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { MusicType, type Music } from "../../../../Type/MusicType";
import SongPlatformActions from "./SongPlatformActions";

describe("SongPlatformActions", () => {
  it("renders platform links and a download button", () => {
    const song: Music = {
      title: "Bodybag",
      coverUrl: "/covers/bodybag.jpg",
      platforms: {
        spotify: "https://spotify.example/bodybag",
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

    const { container } = render(
      <MemoryRouter>
        <SongPlatformActions song={song} />
      </MemoryRouter>,
    );

    const platformLinks =
      container.querySelectorAll<HTMLAnchorElement>(".platform-link");
    expect(platformLinks).toHaveLength(5);
    expect(platformLinks[0]).toHaveAttribute(
      "href",
      "https://spotify.example/bodybag",
    );
    expect(platformLinks[0]).toHaveAttribute("target", "_blank");
    expect(container.querySelector(".download-zip-button")).toBeInTheDocument();
  });
});
