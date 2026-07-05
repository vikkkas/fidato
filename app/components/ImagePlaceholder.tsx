interface ImagePlaceholderProps {
  height?: number | string;
  label?: string;
  style?: React.CSSProperties;
}

export default function ImagePlaceholder({ height = 460, label, style }: ImagePlaceholderProps) {
  return (
    <div
      style={{
        width: "100%",
        height,
        background: "#f0ede8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...style,
      }}
    >
      {label && (
        <span
          style={{
            fontSize: 11,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#c0bdb8",
            fontFamily: "var(--font-jost), sans-serif",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
