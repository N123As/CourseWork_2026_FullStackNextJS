import { render,screen } from "@testing-library/react";
import { describe,expect,it } from "vitest";
import { StatCard } from "@/components/StatCard";

describe("StatCard",()=>{
  it("renders title, value and description",()=>{
    render(<StatCard title="Середній стрес" value="7/10" description="ПОКАЗНИК НАВАНТАЖЕННЯ СТУДЕНТА." />);

    expect(screen.getByText("Середній стрес")).toBeInTheDocument();
    expect(screen.getByText("7/10")).toBeInTheDocument();
    expect(screen.getByText("ПОКАЗНИК НАВАНТАЖЕННЯ СТУДЕНТА.")).toBeInTheDocument();
  });
}); 