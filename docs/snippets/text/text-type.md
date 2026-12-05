# TextType

- **Category:** text
- **Source:** React Bits — <https://reactbits.dev> (component: TextType)
- **Collection:** React Bits (reactbits.dev)
- **Stored:** 2026-12-05
- **Dependencies:** `gsap` (installed)
- **Status:** reference only — stored, not rebuilt in `src/` yet.

Types a sentence or cycles through a list, with backspace or select-style deletion, optional human
mistakes, variable speed, several cursor shapes that glide, per-sentence colours and a
start-on-visible mode.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| text | string \| string[] | - | A sentence, or a list of sentences typed one after another. |
| as | ElementType | div | The element to render, such as h1 or span. |
| prefix | string | '' | Static text shown before the typed part. |
| prefixColor | string | 'currentColor' | Color of the prefix. |
| typingSpeed | number | 50 | Delay between typed characters, in ms. |
| initialDelay | number | 0 | Wait before a sentence starts typing, in ms. |
| pauseDuration | number | 2000 | How long a finished sentence stays before it is cleared, in ms. |
| deletingSpeed | number | 30 | Delay between deleted characters, in ms. |
| deleteMode | 'backspace' \| 'select' | 'backspace' | How a sentence is cleared. |
| typeEffect | 'none' \| 'fade' \| 'blur' \| 'rise' | 'none' | How each character appears as it is typed. |
| mistakes | number | 0 | From 0 to 1. How often a wrong key is hit and corrected. |
| variableSpeed | {min, max} | undefined | Random delay per character for a human feel. |
| loop | boolean | true | Starts over after the last sentence. |
| showCursor | boolean | true | Shows a blinking cursor at the typing position. |
| cursorStyle | 'character' \| 'bar' \| 'block' \| 'underscore' | 'character' | Shape of the cursor. |
| cursorCharacter | string \| ReactNode | '|' | Character or node used when `cursorStyle="character"`. |
| cursorColor | string | 'currentColor' | Color of the cursor. |
| cursorBlinkDuration | number | 0.5 | Half the length of one blink, in seconds. |
| cursorGlide | boolean | true | Glides the cursor smoothly to each new position. |
| hideCursorWhileTyping | boolean | false | Fades the cursor out while typing or clearing. |
| cursorClassName | string | '' | Extra class names for the cursor. |
| className | string | '' | Extra class names for the root element. |
| textColors | string[] | [] | Colors for the sentences, used in turn. |
| onSentenceComplete | (sentence, index) => void | undefined | Called each time a sentence is cleared. |
| startOnVisible | boolean | false | Waits until the text scrolls into view before typing. |
| reverseMode | boolean | false | Reveals each sentence from its last character back to its first. |

## Source code

```jsx
'use client';

import { createElement, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './TextType.css';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const NEIGHBORS = {
  a: 'qwsz',
  b: 'vghn',
  c: 'xdfv',
  d: 'serfcx',
  e: 'wsdr',
  f: 'drtgvc',
  g: 'ftyhbv',
  h: 'gyujnb',
  i: 'ujko',
  j: 'huikmn',
  k: 'jiolm',
  l: 'kop',
  m: 'njk',
  n: 'bhjm',
  o: 'iklp',
  p: 'ol',
  q: 'wa',
  r: 'edft',
  s: 'awedxz',
  t: 'rfgy',
  u: 'yhji',
  v: 'cfgb',
  w: 'qase',
  x: 'zsdc',
  y: 'tghu',
  z: 'asx',
  0: '9p',
  1: '2q',
  2: '13w',
  3: '24e',
  4: '35r',
  5: '46t',
  6: '57y',
  7: '68u',
  8: '79i',
  9: '80o'
};

const EFFECTS = {
  fade: {
    keyframes: [{ opacity: 0 }, { opacity: 1 }],
    options: { duration: 360, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' }
  },
  blur: {
    keyframes: [
      { opacity: 0, filter: 'blur(0.3em)' },
      { opacity: 1, filter: 'blur(0em)' }
    ],
    options: { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
  },
  rise: {
    keyframes: [
      { opacity: 0, top: '0.6em' },
      { opacity: 1, top: '0em' }
    ],
    options: { duration: 480, easing: 'cubic-bezier(0.34, 1.4, 0.64, 1)' }
  }
};

const graphemes = value => {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(value), part => part.segment);
  }
  return Array.from(value);
};

const typoFor = char => {
  const keys = NEIGHBORS[char.toLowerCase()];
  if (!keys) return null;
  const pick = keys[Math.floor(Math.random() * keys.length)];
  return char === char.toLowerCase() ? pick : pick.toUpperCase();
};

const TextType = ({
  text,
  as: Component = 'div',
  typingSpeed = 50,
  initialDelay = 0,
  pauseDuration = 2000,
  deletingSpeed = 30,
  deleteMode = 'backspace',
  loop = true,
  className = '',
  showCursor = true,
  hideCursorWhileTyping = false,
  cursorStyle = 'character',
  cursorCharacter = '|',
  cursorColor = 'currentColor',
  cursorClassName = '',
  cursorBlinkDuration = 0.5,
  cursorGlide = true,
  typeEffect = 'none',
  mistakes = 0,
  prefix = '',
  prefixColor = 'currentColor',
  textColors = [],
  variableSpeed,
  onSentenceComplete,
  startOnVisible = false,
  reverseMode = false,
  ...props
}) => {
  const [textIndex, setTextIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [selected, setSelected] = useState(0);
  const [typo, setTypo] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isVisible, setIsVisible] = useState(!startOnVisible);
  const [reduceMotion, setReduceMotion] = useState(false);
  const containerRef = useRef(null);
  const caretRef = useRef(null);
  const cursorRef = useRef(null);
  const blinkRef = useRef(null);
  const blinkTimeline = useRef(null);
  const blinkResume = useRef(null);
  const caretPosition = useRef(null);
  const placeCursor = useRef(() => {});
  const lastTypo = useRef(-1);
  const onSentenceCompleteRef = useRef(onSentenceComplete);

  const textKey = Array.isArray(text) ? text.join('\u0000') : String(text ?? '');
  const textArray = useMemo(() => textKey.split('\u0000'), [textKey]);
  const index = textIndex % textArray.length;
  const chars = useMemo(() => graphemes(textArray[index]), [textArray, index]);
  const total = chars.length;
  const shown = Math.min(count, total);
  const minSpeed = variableSpeed?.min ?? typingSpeed;
  const maxSpeed = variableSpeed?.max ?? typingSpeed;
  const pace = (minSpeed + maxSpeed) / 2;
  const glideTime = Math.min(0.18, Math.max(0.06, pace * 0.0016));

  useEffect(() => {
    onSentenceCompleteRef.current = onSentenceComplete;
  }, [onSentenceComplete]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!startOnVisible || !containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      { threshold: 0.1 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [startOnVisible]);

  useEffect(() => {
    const blink = blinkRef.current;
    if (!showCursor || !blink) return;
    gsap.set(blink, { opacity: 1 });
    if (reduceMotion || cursorBlinkDuration <= 0) return;

    const hold = cursorBlinkDuration * 0.7;
    const fade = cursorBlinkDuration * 0.45;
    const timeline = gsap.timeline({ repeat: -1 });
    timeline
      .to(blink, { opacity: 0, duration: fade, ease: 'sine.inOut' }, hold)
      .to(blink, { opacity: 1, duration: fade, ease: 'sine.inOut' }, hold + fade + cursorBlinkDuration * 0.4);
    blinkTimeline.current = timeline;

    return () => {
      timeline.kill();
      blinkResume.current?.kill();
      gsap.killTweensOf(blink);
      blinkTimeline.current = null;
    };
  }, [showCursor, cursorBlinkDuration, reduceMotion]);

  useIsomorphicLayoutEffect(() => {
    caretPosition.current = null;
  }, [showCursor]);

  useIsomorphicLayoutEffect(() => {
    placeCursor.current = instant => {
      const caret = caretRef.current;
      const cursor = cursorRef.current;
      if (!caret || !cursor) return;

      const x = caret.offsetLeft;
      const y = caret.offsetTop;
      const last = caretPosition.current;
      if (last && Math.abs(last.x - x) < 0.5 && Math.abs(last.y - y) < 0.5) return;
      caretPosition.current = { x, y };

      if (instant || !last || !cursorGlide || reduceMotion || Math.abs(last.y - y) > 1) {
        gsap.killTweensOf(cursor);
        gsap.set(cursor, { x, y });
      } else {
        gsap.to(cursor, { x, y, duration: glideTime, ease: 'power3.out', overwrite: true });
      }

      const timeline = blinkTimeline.current;
      const blink = blinkRef.current;
      if (instant || !timeline || !blink) return;
      timeline.pause();
      blinkResume.current?.kill();
      gsap.to(blink, { opacity: 1, duration: 0.12, ease: 'power1.out' });
      blinkResume.current = gsap.delayedCall(0.12, () => timeline.restart());
    };
    placeCursor.current(false);
  });

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => placeCursor.current(true));
    observer.observe(node);
    return () => observer.disconnect();
  }, [Component]);

  useEffect(() => {
    if (!isVisible) return;

    let timeout;
    const wait = (ms, next) => {
      timeout = setTimeout(next, ms);
    };
    const speed = () => minSpeed + Math.random() * (maxSpeed - minSpeed);

    if (!isDeleting) {
      if (typo) {
        if (reduceMotion) {
          wait(0, () => setTypo(null));
        } else if (!typo.fixing) {
          if (typo.tail.length < typo.plan.length) {
            wait(speed(), () => setTypo({ ...typo, tail: typo.plan.slice(0, typo.tail.length + 1) }));
          } else {
            wait(260 + Math.random() * 320, () => setTypo({ ...typo, fixing: true }));
          }
        } else if (typo.tail.length) {
          wait(Math.max(45, deletingSpeed), () => setTypo({ ...typo, tail: typo.tail.slice(0, -1) }));
        } else {
          wait(90 + Math.random() * 140, () => setTypo(null));
        }
      } else if (shown < total) {
        const lead = shown === 0 ? initialDelay : 0;
        const next = reverseMode ? total - shown - 1 : shown;
        const wrong = mistakes > 0 && shown > 0 && lastTypo.current !== next ? typoFor(chars[next]) : null;

        if (reduceMotion) {
          wait(lead, () => setCount(total));
        } else if (wrong && Math.random() < Math.min(1, mistakes) * 0.16) {
          lastTypo.current = next;
          const plan = [wrong];
          const follow = chars[reverseMode ? next - 1 : next + 1];
          if (follow && follow.trim() && Math.random() < 0.4) plan.push(follow);
          wait(lead + speed(), () => setTypo({ plan, tail: [wrong], fixing: false }));
        } else {
          wait(lead + speed(), () => setCount(shown + 1));
        }
      } else if (loop || index < textArray.length - 1) {
        wait(pauseDuration, () => setIsDeleting(true));
      }
    } else if (shown > 0) {
      if (reduceMotion) {
        wait(0, () => setCount(0));
      } else if (deleteMode === 'select') {
        if (selected < shown) {
          wait(deletingSpeed, () => setSelected(selected + 1));
        } else {
          wait(Math.max(160, deletingSpeed * 8), () => {
            setSelected(0);
            setCount(0);
          });
        }
      } else {
        wait(deletingSpeed, () => setCount(shown - 1));
      }
    } else {
      onSentenceCompleteRef.current?.(textArray[index], index);
      lastTypo.current = -1;
      setSelected(0);
      setIsDeleting(false);
      setTextIndex((index + 1) % textArray.length);
    }

    return () => clearTimeout(timeout);
  }, [
    isVisible,
    isDeleting,
    shown,
    total,
    chars,
    selected,
    typo,
    index,
    textArray,
    loop,
    deletingSpeed,
    deleteMode,
    pauseDuration,
    initialDelay,
    minSpeed,
    maxSpeed,
    mistakes,
    reverseMode,
    reduceMotion
  ]);

  const animateChar = useCallback(
    node => {
      const effect = EFFECTS[typeEffect];
      if (!node || !effect || reduceMotion || typeof node.animate !== 'function') return;
      node.animate(effect.keyframes, effect.options);
    },
    [typeEffect, reduceMotion]
  );

  const start = reverseMode ? total - shown : 0;
  const marked = Math.min(selected, shown);
  const correct = chars.slice(start, start + shown).map((char, i) => {
    const isMarked = reverseMode ? i < marked : i >= shown - marked;
    return (
      <span
        key={start + i}
        ref={animateChar}
        className={isMarked ? 'text-type__char text-type__char--selected' : 'text-type__char'}
      >
        {char}
      </span>
    );
  });
  const mistyped = (typo?.tail ?? []).map((char, i) => (
    <span key={`typo-${i}`} ref={animateChar} className="text-type__char">
      {char}
    </span>
  ));
  if (reverseMode) mistyped.reverse();

  const caret = (
    <span ref={caretRef} className="text-type__caret">
      {'\u200B'}
    </span>
  );
  const color = textColors.length ? textColors[index % textColors.length] : 'inherit';
  const typing = shown < total || isDeleting || typo !== null;
  const hideCursor = hideCursorWhileTyping && typing;
  const customCursorColor = cursorColor && cursorColor !== 'currentColor' ? { color: cursorColor } : undefined;

  return createElement(
    Component,
    {
      ref: containerRef,
      className: `text-type ${className}`,
      ...props
    },
    <span className="text-type__sr">{prefix + textArray.join(' ')}</span>,
    <span className="text-type__content" aria-hidden="true">
      {prefix ? (
        <span className="text-type__prefix" style={{ color: prefixColor }}>
          {prefix}
        </span>
      ) : null}
      {reverseMode && caret}
      <span style={{ color }}>{reverseMode ? [...mistyped, ...correct] : [...correct, ...mistyped]}</span>
      {!reverseMode && caret}
    </span>,
    showCursor && (
      <span
        ref={cursorRef}
        aria-hidden="true"
        className={`text-type__cursor text-type__cursor--${cursorStyle} ${hideCursor ? 'text-type__cursor--hidden' : ''} ${cursorClassName}`}
        style={customCursorColor}
      >
        <span ref={blinkRef} className="text-type__blink">
          {cursorStyle === 'character' ? cursorCharacter : <span className="text-type__shape" />}
        </span>
      </span>
    )
  );
};

export default TextType;

```

## Component CSS

```css
.text-type {
  position: relative;
  display: inline-block;
  white-space: pre-wrap;
}

.text-type__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.text-type__char {
  position: relative;
}

.text-type__char--selected {
  background-color: color-mix(in srgb, currentColor 25%, transparent);
}

.text-type__caret {
  display: inline-block;
  width: 0;
}

.text-type__cursor {
  position: absolute;
  top: 0;
  left: 0;
  white-space: pre;
  pointer-events: none;
  transition: opacity 0.2s ease;
  will-change: transform;
}

.text-type__cursor--hidden {
  opacity: 0;
}

.text-type__blink {
  display: inline-block;
}

.text-type__cursor--character .text-type__blink {
  margin-left: 0.25rem;
}

.text-type__shape {
  display: inline-block;
  margin-left: 0.06em;
  background-color: currentColor;
}

.text-type__cursor--bar .text-type__shape {
  width: max(2px, 0.07em);
  height: 1.1em;
  vertical-align: -0.2em;
  border-radius: 1px;
}

.text-type__cursor--block .text-type__shape {
  width: 0.56em;
  height: 1.1em;
  vertical-align: -0.2em;
  border-radius: 0.06em;
}

.text-type__cursor--underscore .text-type__shape {
  width: 0.56em;
  height: max(2px, 0.075em);
  vertical-align: -0.12em;
  border-radius: 1px;
}
```

## Notes for this project

Dependencies: `gsap` is installed. The cursor blink and glide use GSAP; no plugin needed.

Good fits: rotating the target roles ("Data Analyst", "Business Analyst", "MIS Analyst") in the
hero, or a one-line "currently learning" strip. All three must be real targets from `PROFILE.md`.

Before it could ship here:

1. **Rank 3 — empty visible text before hydration.** `count` starts at 0, so the visible content is
   empty on first paint; only the `sr-only` span has the text. For the hero, render the real headline
   in the markup and use typing as an enhancement, or pick `initialDelay={0}` and a short string.
2. **Reduced motion is handled.** `reduceMotion` jumps to `setCount(total)`, skips typos and cursor
   blinking; characters appear instantly. Keep that path.
3. **Semantics.** `as` defaults to `div`. Pass `as="h1"` / `"h2"` / `"span"` and keep one stable
   element around the rotating part so the heading does not change level.
4. **Screen reader output.** The root contains a hidden full-string span plus an `aria-hidden` visible
   span. That avoids announcing every keystroke, but it also means all sentences are read up front.
   Keep the list short.
5. **`textColors` and tokens.** Pass token-derived colours, and ensure each colour clears 4.5:1 on
   the background in both themes. The `select` delete mode paints a `currentColor` 25% block.
6. **Layout shift.** The cursor is absolutely positioned and the text area grows as characters
   appear. Reserve a `min-height`/`min-width` on the hero line so the CTA row does not jump.
7. **Timer cleanup.** Every path returns `clearTimeout`. Keep it; the state machine re-runs on each
   character.
