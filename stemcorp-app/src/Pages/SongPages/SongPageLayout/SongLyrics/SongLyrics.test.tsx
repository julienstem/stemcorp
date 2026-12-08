import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SongLyrics from "./SongLyrics";

describe("SongLyrics", () => {
  it("renders the lyrics text", () => {
    const { container } = render(
      <SongLyrics lyrics={"First line\nSecond line"} />,
    );

    expect(container.querySelector(".lyrics")?.textContent).toBe(
      "First line\nSecond line",
    );
  });

  it("shows the empty-lyrics message when lyrics are missing", () => {
    const { container } = render(<SongLyrics />);

    expect(container.querySelector(".no-lyrics")).toBeInTheDocument();
  });
});
