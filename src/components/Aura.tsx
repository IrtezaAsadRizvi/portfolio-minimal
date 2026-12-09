// A slow, soft glow behind a whole section. It fades to nothing at its edges, so it melts into the page.
// Real elements (not pseudo-elements), so glass cards on top can see and frost it.
// The parent section needs `relative isolate`.
export default function Aura() {
  return (
    <div aria-hidden="true" className="aura">
      <span className="aura-blob aura-blob--a" />
      <span className="aura-blob aura-blob--b" />
    </div>
  );
}
