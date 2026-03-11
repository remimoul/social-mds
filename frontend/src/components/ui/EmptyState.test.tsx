import { render, screen } from "@testing-library/react";
import { Bell } from "lucide-react";
import { EmptyState } from "./EmptyState";

describe("EmptyState", () => {
  it("should render the title and description", () => {
    render(
      <EmptyState
        icon={Bell}
        title="Aucune notification"
        description="Reviens plus tard."
      />,
    );

    expect(screen.getByText(/Aucune notification/i)).toBeInTheDocument();
    expect(screen.getByText(/Reviens plus tard/i)).toBeInTheDocument();
  });

  it("should render the action button when provided", () => {
    const onAction = jest.fn();
    render(
      <EmptyState
        icon={Bell}
        title="Test"
        actionLabel="Cliquer ici"
        onAction={onAction}
      />,
    );

    const button = screen.getByRole("button", { name: /Cliquer ici/i });
    expect(button).toBeInTheDocument();
  });
});
