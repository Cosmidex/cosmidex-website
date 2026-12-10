/** A wireframe sphere of meridians and parallels built from CSS 3D transforms. */
export function Gyroscope({ className = "" }: { className?: string }) {
  const meridians = 9;
  const parallels = [-60, -30, 0, 30, 60];
  return (
    <div className={`relative aspect-square [perspective:1200px] ${className}`} aria-hidden="true">
      <div className="absolute inset-[22%] rounded-full bg-violet/30 blur-3xl" />
      <div className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(-18deg)_rotateZ(14deg)]">
        <div className="absolute inset-0 animate-[gyro_40s_linear_infinite] [transform-style:preserve-3d]">
          {Array.from({ length: meridians }).map((_, i) => (
            <div
              key={`m${i}`}
              className="absolute inset-0 rounded-full border border-peri/25"
              style={{ transform: `rotateY(${(i * 180) / meridians}deg)` }}
            />
          ))}
          {parallels.map((lat) => {
            const r = Math.round(Math.cos((lat * Math.PI) / 180) * 1000) / 1000;
            // translateY % is relative to the ring's own size, so divide by r
            const y = Math.round(((Math.sin((lat * Math.PI) / 180) * 50) / r) * 100) / 100;
            return (
              <div
                key={`p${lat}`}
                className={`absolute rounded-full border ${lat === 0 ? "border-violet/80" : "border-peri/20"}`}
                style={{
                  width: `${r * 100}%`,
                  height: `${r * 100}%`,
                  left: `${50 - r * 50}%`,
                  top: `${50 - r * 50}%`,
                  transform: `translateY(${y}%) rotateX(90deg)`,
                }}
              />
            );
          })}
        </div>
      </div>
      <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink shadow-[0_0_30px_8px_rgba(165,180,252,0.6)]" />
      <style>{`@keyframes gyro{to{transform:rotateY(360deg)}}`}</style>
    </div>
  );
}
