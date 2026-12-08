/**
 * A course's description on a Browse Courses card. Shows up to five lines,
 * enough for most descriptions, and ends a longer one with an ellipsis so a
 * long description cannot stretch its whole row of cards.
 */
export function CourseCardDescription({
  description,
}: {
  description: string;
}) {
  return (
    <p className="line-clamp-5 text-sm text-muted-foreground">{description}</p>
  );
}
