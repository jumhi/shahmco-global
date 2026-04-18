export function Logo({ size = 44 }: { size?: number }) {
  return (
    <img
      src="/logo.png"
      alt="Shahmco Global FZC LLC"
      width={size}
      height={size}
      style={{ width: size, height: size, objectFit: "contain", display: "block" }}
      onError={(e) => {
        // fallback to gold circle with initials if image missing
        const el = e.currentTarget;
        el.style.display = "none";
        const fb = document.createElement("div");
        fb.style.cssText = `width:${size}px;height:${size}px;border-radius:50%;background:linear-gradient(135deg,oklch(90% 0.14 85),oklch(68% 0.11 85));display:flex;align-items:center;justify-content:center;font-family:Georgia,serif;font-size:${Math.round(size * 0.35)}px;font-weight:700;color:oklch(10% 0.028 300);letter-spacing:0.02em;`;
        fb.textContent = "SG";
        el.parentNode?.insertBefore(fb, el.nextSibling);
      }}
    />
  );
}
