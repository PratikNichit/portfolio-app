interface Props {
  height?: number;
}

export const Logo = ({ height = 36 }: Props) => (
  <svg
    viewBox="163 136 153 250"
    height={height}
    fill="var(--brand)"
    aria-hidden="true"
    style={{ display: "block" }}
  >
    <path d="M163 136H270L316 182V242H270V181H163Z" />
    <path d="M163 242H270V287H208V386L163 339Z" />
  </svg>
);
