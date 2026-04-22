export const Blob = ({ className, gradient }: { className: string; gradient: string }) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full ${className}`}
      style={{ background: gradient }}
    />
  );
};

export default Blob;
