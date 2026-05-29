import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatCard } from "@/components/StatCard";

describe("StatCard", () => {
  it("renders title, value and description", () => {
    render(
      <StatCard
        title="Середній стрес"
        value="7/10"
        description="Показник навантаження студента."
      />
    );
    expect(screen.getByText("Середній стрес")).toBeInTheDocument();
    expect(screen.getByText("7/10")).toBeInTheDocument(); 
    expect(
      screen.getByText("Показник навантаження студента.")
    ).toBeInTheDocument();
  });
});