# TrueFocus

- **Category:** text
- **Source:** React Bits — <https://reactbits.dev> (component: TrueFocus)
- **Collection:** React Bits (reactbits.dev)
- **Stored:** 2026-12-05
- **Dependencies:** `motion` (installed)
- **Status:** reference only — stored, not rebuilt in `src/` yet.

Puts a moving frame around one word at a time while the others sit blurred. The frame can be corner
brackets, a full outline, an underline or a soft highlight block; it can cycle on a timer or follow
the hovered word.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| sentence | string | 'True Focus' | The text to display with the focus animation. |
| separator | string | ' ' | String used to split the sentence into words. |
| focusStyle | 'brackets' \| 'box' \| 'underline' \| 'highlight' | 'brackets' | How the focused word is marked. |
| borderColor | string | 'green' | Colour of the brackets, box or underline. |
| highlightColor | string | undefined | Colour of the block in the highlight style. Uses the border colour when not set. |
| glowColor | string | 'transparent' | Colour of a soft glow around the frame. No glow by default. |
| focusScale | number | 1 | Scales up the focused word, for example 1.06. The frame grows with it. |
| blurAmount | number | 5 | Blur on the words that are out of focus, in px. |
| unfocusedOpacity | number | 1 | Opacity of the words that are out of focus, from 0 to 1. |
| easing | 'smooth' \| 'spring' | 'smooth' | How the frame moves between words. |
| order | 'sequential' \| 'random' | 'sequential' | Moves the focus in reading order or to a random other word. |
| manualMode | boolean | false | Moves the focus to the hovered word instead of cycling on its own. |
| animationDuration | number | 0.5 | How long the frame takes to move to the next word, in seconds. |
| pauseBetweenAnimations | number | 1 | How long the focus rests on each word before moving on, in seconds. |
| cornerSize | number | 16 | Length of each corner bracket, in px. |
| borderWidth | number | 3 | Thickness of the brackets, box or underline, in px. |

## Source code

```jsx
'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import './TrueFocus.css';

const CORNERS = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
const FRAME_GAP = 10;
const SMOOTH_EASE = [0.65, 0, 0.35, 1];
const SMOOTH_CSS = 'cubic-bezier(0.65, 0, 0.35, 1)';
const SPRING_CSS = 'cubic-bezier(0.34, 1.56, 0.64, 1)';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const TrueFocus = ({
  sentence = 'True Focus',
  separator = ' ',
  manualMode = false,
  focusStyle = 'brackets',
  order = 'sequential',
  easing = 'smooth',
  blurAmount = 5,
  focusScale = 1,
  borderColor = 'green',
  highlightColor,
  glowColor = 'transparent',
  animationDuration = 0.5,
  pauseBetweenAnimations = 1,
  cornerSize = 16,
  borderWidth = 3,
  unfocusedOpacity = 1
}) => {
  const words = sentence.split(separator).filter(word => word.trim() !== '');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [focusRect, setFocusRect] = useState(null);
  const containerRef = useRef(null);
  const wordRefs = useRef([]);
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : animationDuration;
  const activeIndex = words.length ? currentIndex % words.length : -1;
  const spring = easing === 'spring' && !reduceMotion;
  const transition = spring
    ? { type: 'spring', visualDuration: duration, bounce: 0.38 }
    : { duration, ease: SMOOTH_EASE };

  useEffect(() => {
    if (manualMode || words.length < 2) return;
    const interval = setInterval(
      () => {
        const roll = Math.random();
        setCurrentIndex(prev => {
          const current = prev % words.length;
          if (order !== 'random') return (current + 1) % words.length;
          const next = Math.floor(roll * (words.length - 1));
          return next >= current ? next + 1 : next;
        });
      },
      (animationDuration + pauseBetweenAnimations) * 1000
    );
    return () => clearInterval(interval);
  }, [manualMode, animationDuration, pauseBetweenAnimations, words.length, order]);

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    const word = wordRefs.current[activeIndex];
    if (!container || !word) return;

    const measure = () => {
      const next = { x: word.offsetLeft, y: word.offsetTop, width: word.offsetWidth, height: word.offsetHeight };
      setFocusRect(prev =>
        prev && prev.x === next.x && prev.y === next.y && prev.width === next.width && prev.height === next.height
          ? prev
          : next
      );
    };

    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    wordRefs.current.forEach(node => node && observer.observe(node));
    return () => observer.disconnect();
  }, [activeIndex, sentence, separator]);

  const frame = focusRect && {
    x: focusRect.x - (focusRect.width * (focusScale - 1)) / 2,
    y: focusRect.y - (focusRect.height * (focusScale - 1)) / 2,
    width: focusRect.width * focusScale,
    height: focusRect.height * focusScale
  };

  const corners = frame && {
    'top-left': { x: frame.x - FRAME_GAP, y: frame.y - FRAME_GAP },
    'top-right': { x: frame.x + frame.width + FRAME_GAP - cornerSize, y: frame.y - FRAME_GAP },
    'bottom-left': { x: frame.x - FRAME_GAP, y: frame.y + frame.height + FRAME_GAP - cornerSize },
    'bottom-right': {
      x: frame.x + frame.width + FRAME_GAP - cornerSize,
      y: frame.y + frame.height + FRAME_GAP - cornerSize
    }
  };

  const shapes = frame && {
    box: {
      x: frame.x - FRAME_GAP,
      y: frame.y - FRAME_GAP,
      width: frame.width + FRAME_GAP * 2,
      height: frame.height + FRAME_GAP * 2
    },
    underline: {
      x: frame.x,
      y: frame.y + frame.height + FRAME_GAP * 0.4,
      width: frame.width,
      height: borderWidth
    },
    highlight: {
      x: frame.x - frame.height * 0.14,
      y: frame.y + frame.height * 0.04,
      width: frame.width + frame.height * 0.28,
      height: frame.height * 0.92
    }
  };

  const frameStyle = {
    '--border-color': borderColor,
    '--highlight-color': `color-mix(in srgb, ${highlightColor ?? borderColor} 30%, transparent)`,
    '--glow-color': glowColor,
    '--corner-size': `${cornerSize}px`,
    '--border-width': `${borderWidth}px`
  };

  return (
    <div className="focus-container" ref={containerRef} style={frameStyle}>
      {focusStyle === 'highlight' && shapes && (
        <motion.span
          className="focus-highlight"
          aria-hidden="true"
          initial={{ ...shapes.highlight, opacity: 0 }}
          animate={{ ...shapes.highlight, opacity: 1 }}
          transition={transition}
        />
      )}

      {words.map((word, index) => {
        const isActive = index === activeIndex;
        return (
          <span
            key={index}
            ref={el => {
              wordRefs.current[index] = el;
            }}
            className={`focus-word ${manualMode ? 'manual' : ''} ${isActive && !manualMode ? 'active' : ''}`}
            style={{
              filter: `blur(${isActive ? 0 : blurAmount}px)`,
              opacity: isActive ? 1 : unfocusedOpacity,
              transform: focusScale !== 1 ? `scale(${isActive ? focusScale : 1})` : undefined,
              transition: `filter ${duration}s ease, opacity ${duration}s ease, transform ${duration}s ${spring ? SPRING_CSS : SMOOTH_CSS}`
            }}
            onMouseEnter={() => {
              if (manualMode) setCurrentIndex(index);
            }}
          >
            {word}
          </span>
        );
      })}

      {shapes && corners && focusStyle !== 'highlight' && (
        <div className="focus-frame" aria-hidden="true">
          {focusStyle === 'box' && (
            <motion.span
              className="focus-box"
              initial={{ ...shapes.box, opacity: 0 }}
              animate={{ ...shapes.box, opacity: 1 }}
              transition={transition}
            />
          )}
          {focusStyle === 'underline' && (
            <motion.span
              className="focus-underline"
              initial={{ ...shapes.underline, opacity: 0 }}
              animate={{ ...shapes.underline, opacity: 1 }}
              transition={transition}
            />
          )}
          {focusStyle !== 'box' &&
            focusStyle !== 'underline' &&
            CORNERS.map(corner => (
              <motion.span
                key={corner}
                className={`corner ${corner}`}
                initial={{ ...corners[corner], opacity: 0 }}
                animate={{ ...corners[corner], opacity: 1 }}
                transition={transition}
              />
            ))}
        </div>
      )}
    </div>
  );
};

export default TrueFocus;
```

## Component CSS

```css
.focus-container {
  position: relative;
  display: flex;
  gap: 1em;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  outline: none;
  user-select: none;
}

.focus-word {
  position: relative;
  font-size: 3rem;
  font-weight: 900;
  cursor: pointer;
  transition:
    filter 0.3s ease,
    color 0.3s ease;
  outline: none;
  user-select: none;
}

.focus-word.active {
  filter: blur(0);
}

.focus-frame {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
}

.focus-highlight {
  position: absolute;
  top: 0;
  left: 0;
  border-radius: 6px;
  background-color: var(--highlight-color);
  pointer-events: none;
}

.focus-box {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  border: var(--border-width, 3px) solid var(--border-color, currentColor);
  border-radius: 6px;
  filter: drop-shadow(0 0 4px var(--glow-color, transparent));
}

.focus-underline {
  position: absolute;
  top: 0;
  left: 0;
  border-radius: calc(var(--border-width, 3px) / 2);
  background-color: var(--border-color, currentColor);
  filter: drop-shadow(0 0 4px var(--glow-color, transparent));
}

.corner {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: var(--corner-size, 1rem);
  height: var(--corner-size, 1rem);
  border: var(--border-width, 3px) solid var(--border-color, currentColor);
  border-radius: 3px;
  filter: drop-shadow(0 0 4px var(--glow-color, transparent));
}

.top-left {
  border-right: none;
  border-bottom: none;
}

.top-right {
  border-left: none;
  border-bottom: none;
}

.bottom-left {
  border-right: none;
  border-top: none;
}

.bottom-right {
  border-left: none;
  border-top: none;
}
```

## Notes for this project

Dependencies: `motion` is installed.

Good fits: a short skills strip ("SQL · Excel · Python · dashboards") where one tool holds focus at a
time, or a single line of three target roles. Not body copy.

Before it could ship here:

1. **Rank 3 — blurred words are harder to read, and the loop continues under reduced motion.**
   `useReducedMotion` zeroes the transition duration, but does **not** clear `blurAmount` or stop the
   `setInterval`. Under `reduce` the sentence still swaps focus and every non-active word stays
   blurred. A rebuild must either set `blurAmount={0}` and `manualMode` under reduce, or skip the
   effect entirely.
2. **Content.** The words are real text in the DOM, visible before JS, so crawlers and no-JS
   visitors get the full sentence. Keep that; do not replace the words with images.
3. **Semantics.** The root is a `<div>` and each word a `<span>`. Wrap it in a heading or paragraph
   and keep the accessible text as normal prose; the frame is `aria-hidden`.
4. **Manual mode is pointer-only.** `manualMode` changes focus on `mouseenter`. There is no focus or
   keyboard equivalent, so do not make it the only way to read a statement. Auto mode is the safer
   default here.
5. **CSS defaults.** `.focus-word` hard-codes `3rem` / `900` and a pointer cursor. Take the scale and
   weight from `DESIGN.md`, and only set `cursor: pointer` when `manualMode` is on.
6. **Colour.** `borderColor` defaults to `green`. Pass token-derived colours (`--accent`,
   `--ring`); the highlight uses `color-mix` at 30%, so check the text still clears AA on both
   themes.
7. **Measurement.** The frame is positioned from `offsetLeft`/`offsetTop`, so it assumes the
   container is the offset parent. Keep `.focus-container { position: relative }`; removing it
   throws the frame off.
8. **Cleanup.** The interval and `ResizeObserver` both clean up. Keep them.
