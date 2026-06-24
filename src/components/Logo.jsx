export default function Logo({ className = "size-9" }) {
  return (
    <img
      src="/logo.svg"
      alt="TaskFlow logo"
      className={className}
      width="40"
      height="40"
    />
  );
}
