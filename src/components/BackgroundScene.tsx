export function BackgroundScene() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('/assets/muong-than-background.jpg')",
      }}
    />
  );
}
