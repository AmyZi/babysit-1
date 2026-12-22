export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="11" cy="12" r="7" fill="#2F5D50" />
      <circle cx="21" cy="12" r="7" fill="#C9704B" fillOpacity=".85" />
      <circle cx="16" cy="21" r="7" fill="#1E2A25" fillOpacity=".9" />
    </svg>
  );
}
