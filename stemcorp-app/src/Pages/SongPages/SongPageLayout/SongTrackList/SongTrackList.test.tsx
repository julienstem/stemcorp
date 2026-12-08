import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MusicType, type Music } from "../../../../Type/MusicType";
import SongTrackList from "./SongTrackList";

vi.mock("../../../../Components/TracklistCard/TracklistCard", () => ({
  default: ({ track }: { track: { name: string } }) => <span>{track.name}</span>,
}));

describe("SongTrackList", () => {
  it("renders every track in the project", () => {
    const parent: Music = {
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
      tracks: [
        { name: "01_Bodybag", fileUrl: "" },
        { name: "02_TwinTower", fileUrl: "" },
      ],
      available: true,
    };

    render(<SongTrackList parent={parent} />);

    expect(screen.getByText("01_Bodybag")).toBeInTheDocument();
    expect(screen.getByText("02_TwinTower")).toBeInTheDocument();
  });
});
