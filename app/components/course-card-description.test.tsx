import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CourseCardDescription } from "./course-card-description";

const render = (description: string) =>
  renderToStaticMarkup(<CourseCardDescription description={description} />);

describe("CourseCardDescription", () => {
  it("renders the whole description text", () => {
    const description =
      "Learn TypeScript from the ground up: types, generics, narrowing and the patterns real codebases use every day.";
    expect(render(description)).toContain(description);
  });

  it("clamps the description to five lines", () => {
    const html = render("A description.");
    expect(html).toContain("line-clamp-5");
    expect(html).not.toContain("line-clamp-2");
  });
});
