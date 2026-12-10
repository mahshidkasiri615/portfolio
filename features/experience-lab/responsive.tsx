import {useEffect, useRef, useState, type PointerEvent} from 'react';
import {Laptop, Tablet, Smartphone, GripVertical, Menu} from 'lucide-react';
import {BrowserFrame, type DemoProps} from './ui';
import {lab as styles} from './lab-styles';

const widths = [860, 565, 300];
const deviceIcons = [Laptop, Tablet, Smartphone];

export function Responsive({copy}: DemoProps) {
  const [requested, setRequested] = useState(widths[0]);
  const [actual, setActual] = useState(0);
  const [available, setAvailable] = useState(860);
  const [dragging, setDragging] = useState(false);
  const [menu, setMenu] = useState(false);
  const [story, setStory] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const drag = useRef<{x: number; width: number; direction: number} | null>(null);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const width = Math.round(entry.contentRect.width);
        if (entry.target === stage.current) setAvailable(width);
        else setActual(width);
      }
    });
    if (stage.current) observer.observe(stage.current);
    if (screen.current) observer.observe(screen.current);
    return () => observer.disconnect();
  }, []);

  const setWidth = (width: number) =>
    setRequested(Math.round(Math.min(available, Math.max(Math.min(210, available), width))));
  function move(event: PointerEvent<HTMLButtonElement>) {
    if (drag.current)
      setWidth(drag.current.width + (event.clientX - drag.current.x) * drag.current.direction * 2);
  }

  return (
    <div className={styles.demoStack}>
      <div className={styles.toolbar}>
        {deviceIcons.map((Icon, index) => (
          <button
            key={index}
            className={styles.control}
            type="button"
            aria-pressed={widths[index] === requested}
            onClick={() => {
              setRequested(widths[index]);
              setMenu(false);
            }}
          >
            <Icon size={16} aria-hidden="true" />
            {copy.devices[index]}
          </button>
        ))}
        <output className={styles.viewport} aria-label={copy.width}>
          <bdi>{actual || requested} px</bdi>
        </output>
      </div>
      <div className={styles.deviceStage} ref={stage}>
        <div
          className={styles.device}
          data-dragging={dragging}
          style={{
            inlineSize:
              requested === widths[2] ? Math.min(requested, Math.max(210, available - 30)) : requested,
          }}
        >
          <BrowserFrame address="fieldnotes / collection">
            <div className={styles.containerPage} ref={screen}>
              <div className={styles.fieldNav}>
                <strong lang="en">FIELDNOTES</strong>
                <button
                  type="button"
                  className={styles.fieldMenu}
                  aria-label={copy.navigation}
                  aria-expanded={menu}
                  onClick={() => setMenu(!menu)}
                >
                  <Menu size={17} />
                </button>
                <nav data-open={menu} aria-label={copy.navigation}>
                  {copy.stories.map((name, index) => (
                    <button
                      type="button"
                      aria-pressed={story === index}
                      key={name}
                      onClick={() => {
                        setStory(index);
                        setMenu(false);
                      }}
                    >
                      {name}
                    </button>
                  ))}
                </nav>
              </div>
              <div className={styles.fieldHero} data-story={story}>
                <span>{copy.stories[story]}</span>
                <strong>{copy.collection}</strong>
                <p>{copy.collectionText}</p>
              </div>
              <div className={styles.fieldStories}>
                {copy.stories.map((name, index) => (
                  <button
                    type="button"
                    key={name}
                    data-story={index}
                    aria-pressed={story === index}
                    onClick={() => setStory(index)}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
          </BrowserFrame>
          <button
            type="button"
            className={styles.resizeHandle}
            aria-label={copy.width}
            onPointerDown={(event) => {
              if (event.button !== 0 || !event.isPrimary) return;
              drag.current = {
                x: event.clientX,
                width: actual + 2,
                direction: getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1,
              };
              event.currentTarget.setPointerCapture(event.pointerId);
              setDragging(true);
            }}
            onPointerMove={move}
            onLostPointerCapture={() => {
              drag.current = null;
              setDragging(false);
            }}
            onKeyDown={(event) => {
              if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
              event.preventDefault();
              setWidth(actual + (event.key === 'ArrowRight' ? 24 : -24));
            }}
          >
            <GripVertical size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
