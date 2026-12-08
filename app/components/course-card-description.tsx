export function CourseCardDescription({
  description,
}: {
  description: string;
}) {
  return (
    <p className="line-clamp-5 text-sm text-muted-foreground">{description}</p>
  );
}
