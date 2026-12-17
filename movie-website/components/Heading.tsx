interface HeadingProps {
  children: React.ReactNode;
  level?: 1 | 2 | 3;
}

function Heading({ children, level = 1 }: HeadingProps) {
  const Tag = `h${level}` as "h1" | "h2" | "h3";

  return <Tag className="heading">{children}</Tag>;
}

export default Heading;
