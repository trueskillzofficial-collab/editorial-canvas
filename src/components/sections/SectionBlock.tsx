import { ReactNode } from "react";

interface SectionBlockProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  id?: string;
  variant?: "default" | "alternate";
}

const SectionBlock = ({
  title,
  subtitle,
  children,
  className = "",
  id,
  variant = "default",
}: SectionBlockProps) => (
  <section
    id={id}
    className={`section-padding ${variant === "alternate" ? "bg-secondary/30" : ""} ${className}`}
  >
    <div className="container-editorial">
      {(title || subtitle) && (
        <div
          className="reveal text-center mb-12 md:mb-16"
        >
          {title && <h2 className="heading-editorial mb-4">{title}</h2>}
          <div className="divider-gold mb-4" />
          {subtitle && <p className="subheading-editorial">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  </section>
);

export default SectionBlock;
