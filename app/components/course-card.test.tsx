import type { ComponentProps } from "react";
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

function render(
  props: Partial<ComponentProps<typeof CourseCard>> = {}
): string {
  return renderToStaticMarkup(
    <MemoryRouter>
      <CourseCard course={course} footer="$39.99" {...props} />
    </MemoryRouter>
  );
}

function between(html: string, from: string, to: string) {
  const start = html.indexOf(from);
  const end = html.indexOf(to);
  if (start < 0 || end < 0 || end < start) {
    throw new Error(`"${from}" does not come before "${to}"`);
  }
  return html.slice(start, end);
}

describe("CourseCard", () => {
  it("links the whole tile to the course page", () => {
    expect(render()).toContain('href="/courses/intro-to-typescript"');
  });

  it("names the instructor as 'by …' under the title, before the description", () => {
    const header = between(render(), course.title, course.description);
    expect(header).toMatch(/by (<!-- -->)?Sarah Chen/);
  });

  it("sets the instructor in body-size, full-contrast text, not small print", () => {
    const header = between(render(), course.title, course.description);
    const instructorLine = header.match(/<span class="([^"]*)"><img/);
    expect(instructorLine?.[1]).toContain("text-sm");
    expect(instructorLine?.[1]).toContain("text-foreground");
    expect(instructorLine?.[1]).not.toContain("text-xs");
    expect(instructorLine?.[1]).not.toContain("text-muted-foreground");
  });

  it("keeps the instructor out of the footer", () => {
    const html = render({ footer: <span>FOOTER</span> });

    const afterDescription = html.slice(html.indexOf(course.description));
    expect(afterDescription).toContain("FOOTER");
    expect(afterDescription).not.toContain("Sarah Chen");
    expect(html).toContain("<span>FOOTER</span>");
  });

  it("shows the instructor avatar at 25px", () => {
    expect(render()).toMatch(
      /<img src="\/avatars\/sarah.png" alt="Sarah Chen" class="[^"]*size-\[25px\]/
    );
  });

  it("puts the eyebrow above the title and the rating below the instructor", () => {
    const html = render({
      eyebrow: <span>EYEBROW</span>,
      rating: <span>RATING</span>,
      children: <div>PROGRESS</div>,
    });

    const order = ["EYEBROW", course.title, "Sarah Chen", "RATING", "PROGRESS"];
    const positions = order.map((text) => html.indexOf(text));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });
});
