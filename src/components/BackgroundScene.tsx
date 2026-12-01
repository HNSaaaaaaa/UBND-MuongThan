export function BackgroundScene() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(180deg, #540711 0%, #740911d9 27%, #54111b70 68%, #39060eb3 100%), url('/assets/muong-than-background.jpg')",
      }}
    />
  );
}
