export function Reveal({ as: Tag = 'div', style, children, ...rest }: {
  as?: React.ElementType;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  [key: string]: unknown;
}) {
  return (
    <Tag data-reveal="1" style={style} {...rest}>
      {children}
    </Tag>
  );
}
