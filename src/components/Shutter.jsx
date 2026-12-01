// Camera "capture" effect, played when a photo is hovered:
// focus corners snap in → the lens iris closes and reopens → a soft flash.
// Pure CSS (Shutter.css). Place it inside any element with the `.has-shutter` class.

import "./Shutter.css";

export default function Shutter() {
  return (
    <span className="shutter" aria-hidden="true">
      <span className="shutter-corner top-left" />
      <span className="shutter-corner top-right" />
      <span className="shutter-corner bottom-left" />
      <span className="shutter-corner bottom-right" />
      <span className="shutter-iris" />
      <span className="shutter-flash" />
    </span>
  );
}
