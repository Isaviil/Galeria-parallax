import { forwardRef, type ReactNode } from "react";

interface GalleryColumnProps {
  children?: ReactNode;
  className?: string;
}

const GalleryColumn = forwardRef<HTMLDivElement, GalleryColumnProps>(
  ({ children, className = "" }, ref) => {
    return (
      <div
        ref={ref}
        className={`flex flex-col gap-2.5 md:gap-3 p-0.5 md:p-1 bg-transparent will-change-transform ${className}`}
      >
        {children}
      </div>
    );
  },
);

GalleryColumn.displayName = "GalleryColumn";
export default GalleryColumn;
