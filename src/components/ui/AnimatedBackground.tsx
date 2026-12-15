/**
 * Static page background: base colour, two soft glows and a faint engineering
 * grid that fades out toward the edges. No canvas and no animation, so it
 * costs nothing per frame (the 3D scenes carry the motion instead).
 */
export default function AnimatedBackground() {
  return (
    <div className="animated-background-root fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden>
      <div className="absolute inset-0 bg-[#08080c] [.light_&]:bg-[#ece8e2]" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_85%_0%,rgba(166,122,82,0.16),transparent_70%),radial-gradient(45%_40%_at_0%_100%,rgba(138,98,64,0.10),transparent_70%)] [.light_&]:bg-[radial-gradient(60%_45%_at_85%_0%,rgba(217,174,136,0.38),transparent_70%),radial-gradient(45%_40%_at_0%_100%,rgba(198,125,69,0.16),transparent_70%)]" />
      <div className="bg-grid absolute inset-0" />
    </div>
  )
}
