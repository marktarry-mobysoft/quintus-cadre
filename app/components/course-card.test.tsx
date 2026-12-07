import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { CourseCard, type CourseCardCourse } from "./course-card";

const course: CourseCardCourse = {
  slug: "intro-to-typescript",
  title: "Introduction to TypeScript",
  description: "Types for people who write JavaScript.",
  coverImageUrl: null,
  instructorName: "Sarah Chen",
  instructorAvatarUrl: "/avatars/sarah.png",
};

function between(html: string, from: string, to: string) {
  return html.slice(html.indexOf(from), html.indexOf(to));
}

describe("CourseCard", () => {
  it("links the whole tile to the course page", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <CourseCard course={course} footer="$39.99" />
      </MemoryRouter>
    );

    expect(html).toContain('href="/courses/intro-to-typescript"');
  });

  it("names the instructor as 'by …' under the title, before the description", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <CourseCard course={course} footer="$39.99" />
      </MemoryRouter>
    );

    const header = between(html, course.title, course.description);
    expect(header).toMatch(/by (<!-- -->)?Sarah Chen/);
  });

  it("keeps the instructor out of the footer", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <CourseCard course={course} footer={<span>FOOTER</span>} />
      </MemoryRouter>
    );

    const afterDescription = html.slice(html.indexOf(course.description));
    expect(afterDescription).toContain("FOOTER");
    expect(afterDescription).not.toContain("Sarah Chen");
    expect(html).toContain("<span>FOOTER</span>");
  });

  it("shows the instructor avatar at 25px", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <CourseCard course={course} footer="$39.99" />
      </MemoryRouter>
    );

    expect(html).toMatch(
      /<img src="\/avatars\/sarah.png" alt="Sarah Chen" class="[^"]*size-\[25px\]/
    );
  });

  it("puts the eyebrow above the title and the rating below the instructor", () => {
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <CourseCard
          course={course}
          eyebrow={<span>EYEBROW</span>}
          rating={<span>RATING</span>}
          footer="$39.99"
        >
          <div>PROGRESS</div>
        </CourseCard>
      </MemoryRouter>
    );

    const order = ["EYEBROW", course.title, "Sarah Chen", "RATING", "PROGRESS"];
    const positions = order.map((text) => html.indexOf(text));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });
});
