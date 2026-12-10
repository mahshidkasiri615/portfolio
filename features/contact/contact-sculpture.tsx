const jacketStart = -74;
const tipStart = -26;
const extension = 46;
const jacketScale = 1 + extension / (tipStart - jacketStart);

export function ContactSculpture() {
  return (
    <div
      className="closing-art relative min-h-[clamp(13.5rem,24vw,22rem)] justify-self-stretch pointer-events-none max-[750px]:min-h-[clamp(13rem,56vw,18rem)] ltr:scale-x-[-1]"
      aria-hidden="true"
    >
      <svg className="absolute inset-0 size-full overflow-visible" viewBox="0 0 840 840" focusable="false">

        <defs>
          <image
            id="contact-poster"
            href="/routing-sculpture.webp"
            width="840"
            height="840"
            transform="rotate(21.85) translate(-784 -230)"
          />
          <clipPath id="contact-poster-body">
            <rect x="-1200" y="-1200" width={1200 + jacketStart + 0.25} height="2400" />
          </clipPath>
          <clipPath id="contact-poster-jackets">
            <rect x={jacketStart - 0.25} y="-1200" width={tipStart - jacketStart + 0.5} height="2400" />
          </clipPath>
          <clipPath id="contact-poster-tips">
            <rect x={tipStart - 0.25} y="-1200" width="1200" height="2400" />
          </clipPath>
        </defs>
        {/* Work along the output axis so the jacket can grow without moving the frame or stretching the pins. */}
        <g transform="translate(784 230) rotate(-21.85)">
          <use href="#contact-poster" clipPath="url(#contact-poster-body)" />
          <g data-dock-flex data-base={jacketStart} data-tip={tipStart + extension}>
            <g data-dock-jacket>
              <use
                href="#contact-poster"
                clipPath="url(#contact-poster-jackets)"
                transform={`translate(${jacketStart} 0) scale(${jacketScale} 1) translate(${-jacketStart} 0)`}
              />
            </g>
            <g data-dock-tips>
              <use
                href="#contact-poster"
                clipPath="url(#contact-poster-tips)"
                transform={`translate(${extension} 0)`}
              />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
