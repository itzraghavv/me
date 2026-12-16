import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
};

export function SectionHeading({ children, aside, className }: Props) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b-[1.5px] border-rule pb-3",
        className
      )}
    >
      <h2 className="font-display text-2xl font-extrabold tracking-tight md:text-[28px]">
        {children}
      </h2>
      {aside}
    </div>
  );
}

export function TextLink({
  href,
  children,
  className,
  external,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        "font-medium text-link underline underline-offset-[3px] decoration-1 transition-opacity hover:opacity-70",
        className
      )}
    >
      {children}
    </a>
  );
}
