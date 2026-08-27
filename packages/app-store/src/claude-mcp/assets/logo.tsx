import claudeIcon from "./claude.png";

export const Logo = () => {
  return (
    <img
      src={(claudeIcon as { src: string }).src}
      alt="Claude"
      width={36}
      height={36}
      loading="lazy"
      decoding="async"
      className="w-9 h-9 rounded-lg"
    />
  );
};
