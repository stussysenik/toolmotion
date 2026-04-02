import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { App } from "../../demo/App";

describe("App", () => {
  it("renders a default story and lets the user switch patterns", async () => {
    const user = userEvent.setup();

    render(<App />);

    expect(screen.getByRole("heading", { name: /command menu/i })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /row insert/i }));
    expect(await screen.findByRole("heading", { name: /row insert/i })).toBeInTheDocument();
  });

  it("toggles reduced motion and updates the preview mode label", async () => {
    const user = userEvent.setup();

    render(<App />);

    expect(screen.getByText(/preview mode: default/i)).toBeInTheDocument();
    await user.click(screen.getByRole("switch", { name: /reduced motion/i }));
    expect(screen.getByText(/preview mode: reduced/i)).toBeInTheDocument();
  });
});
