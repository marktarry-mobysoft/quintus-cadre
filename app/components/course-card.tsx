import type { ReactNode } from "react";
import { Link } from "react-router";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "~/components/ui/card";
import { Skeleton } from "~/components/ui/skeleton";
import { CourseImage } from "~/components/course-image";
import { UserAvatar } from "~/components/user-avatar";

export type CourseCardCourse = {
  slug: string;
  title: string;
  description: string;
  coverImageUrl: string | null;
  instructorName: string;
  instructorAvatarUrl: string | null;
};

export function CourseCard({
  course,
  eyebrow,
  rating,
  children,
  footer,
}: {
  course: CourseCardCourse;
  eyebrow?: ReactNode;
  rating?: ReactNode;
  children?: ReactNode;
  footer: ReactNode;
}) {
  return (
    <Link to={`/courses/${course.slug}`} className="group">
      <Card className="h-full overflow-hidden pt-0 transition-shadow group-hover:shadow-md">
        <div className="aspect-video overflow-hidden">
          <CourseImage
            src={course.coverImageUrl}
            alt={course.title}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        </div>
        <CardHeader>
          {eyebrow}
          <h3 className="text-lg font-semibold leading-tight group-hover:text-primary">
            {course.title}
          </h3>
          <CourseInstructor
            name={course.instructorName}
            avatarUrl={course.instructorAvatarUrl}
          />
          {rating}
        </CardHeader>
        <CardContent>
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {course.description}
          </p>
        </CardContent>
        {children}
        <CardFooter className="flex items-center justify-between text-xs text-muted-foreground">
          {footer}
        </CardFooter>
      </Card>
    </Link>
  );
}

function CourseInstructor({
  name,
  avatarUrl,
}: {
  name: string;
  avatarUrl: string | null;
}) {
  return (
    <span className="mt-1 flex items-center gap-1.5 text-sm font-medium text-foreground">
      <UserAvatar name={name} avatarUrl={avatarUrl} className="size-[25px]" />
      by {name}
    </span>
  );
}

export function CourseCardSkeleton() {
  return (
    <Card className="h-full">
      <Skeleton className="aspect-video rounded-b-none rounded-t-lg" />
      <CardHeader>
        <Skeleton className="mb-1 h-3 w-16" />
        <Skeleton className="h-5 w-3/4" />
        <div className="mt-1 flex items-center gap-1.5">
          <Skeleton className="size-[25px] rounded-full" />
          <Skeleton className="h-4 w-28" />
        </div>
        <Skeleton className="mt-1 h-4 w-24" />
      </CardHeader>
      <CardContent>
        <Skeleton className="mb-1 h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
      </CardContent>
      <CardFooter className="flex items-center justify-end">
        <Skeleton className="h-3 w-16" />
      </CardFooter>
    </Card>
  );
}
