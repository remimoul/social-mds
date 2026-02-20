import { fireEvent, render, screen } from "@testing-library/react";
import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/context/ToastContext";
import { ScoopCard } from "./ScoopCard";

const mockScoop = {
  id: "1",
  user: {
    name: "Test User",
    handle: "test_user",
    avatar: "T",
    role: "B3",
    type: "STUDENT" as const,
  },
  content: "Ceci est un scoop de test #MDS",
  time: "2m",
  createdAt: new Date().toISOString(),
  stats: { comments: 0, likes: 10, views: 100 },
  campus: "Paris",
};

describe("ScoopCard", () => {
  it("should render the scoop content", () => {
    render(
      <AuthProvider>
        <ToastProvider>
          <ScoopCard scoop={mockScoop} />
        </ToastProvider>
      </AuthProvider>,
    );

    expect(screen.getByText(/Ceci est un scoop de test/i)).toBeInTheDocument();
    expect(screen.getByText(/Test User/i)).toBeInTheDocument();
  });

  it("should toggle comments when the comment button is clicked", () => {
    render(
      <AuthProvider>
        <ToastProvider>
          <ScoopCard scoop={mockScoop} />
        </ToastProvider>
      </AuthProvider>,
    );

    const commentButton = screen.getByRole("button", { name: /0/i }); // comments count is 0
    fireEvent.click(commentButton);

    expect(
      screen.getByPlaceholderText(/Répondre au scoop/i),
    ).toBeInTheDocument();
  });
});
