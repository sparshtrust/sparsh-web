/** Figma content container (max 1680px). Use for in-container content;
 *  skip it for full-bleed / "beyond container" elements. */
export default function Container({ as: Tag = "div", className = "", children, ...props }) {
  return (
    <Tag className={`container-site ${className}`} {...props}>
      {children}
    </Tag>
  );
}