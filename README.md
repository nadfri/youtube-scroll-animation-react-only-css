CSS scroll animations with animation-timeline

This project demonstrates scroll-driven animations using the CSS Animation Timeline API (animation-timeline / scroll timelines). Animations in this repo are driven with CSS only — no JavaScript required for the animation logic.

The app contains small, focused examples that show how to use scroll timelines to animate headers, inputs and hero sections.

## Quick Start

Install dependencies and run the dev server:

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000 in your browser.

## Examples from this project

The following snippets are taken directly from the project components and show how the app uses scroll timelines.

- Header background fade: see [src/ui/Header/Header.css](src/ui/Header/Header.css#L1-L40)

```css
.Header {
  position: fixed;
  top: 0;
  height: 65px;
  width: 100%;
  padding-inline: 20px;

  /* animate background opacity as the page scrolls */
  animation: to-black both;
  animation-timeline: scroll();
  animation-range: 350px 385px;
}

@keyframes to-black {
  0% {
    background-color: rgba(29, 29, 29, 0);
  }
  100% {
    background-color: rgba(29, 29, 29, 1);
  }
}
```

This transitions the header background from transparent to opaque between the scroll positions at ~350px and ~385px.

- Search bar shrink-on-scroll: see [src/ui/SearchBar/SearchBar.css](src/ui/SearchBar/SearchBar.css#L1-L80)

```css
.SearchBar input {
  padding-inline: 48px;
  border-radius: 2px;
  border: none;

  /* shrink the input height when the page scrolls */
  animation: reduce-height both;
  animation-timeline: scroll();
  animation-range: 350px 385px;
}

@keyframes reduce-height {
  0% {
    height: 65px;
  }
  100% {
    height: 40px;
  }
}
```

This makes the search input reduce its height over the same small scroll window used by the header, producing a cohesive transition.

- Hero (fixed background): see [src/ui/Hero/Hero.css](src/ui/Hero/Hero.css#L1-L40)

```css
.Hero {
  position: fixed;
  top: 0;
  width: 100%;
  height: 450px;
  background-image: url('/costa-rica2.webp');
  background-size: cover;
  background-position: center;
}
```

The hero is positioned as a fixed background layer; other components animate on top of it using the scroll timeline.

## Notes on usage and support

- The project uses the `scroll()` timeline shorthand (supported in some implementations) and `animation-timeline` + `animation-range` to bind keyframe progress to scroll position.
- Browser support for the Animation Timeline API is evolving. Use `@supports` or conditional styles to provide fallbacks when native support is missing.

## Project structure

- `src/app` — Next.js routes and pages
- `src/ui` — reusable UI components and examples (Header, Hero, NavBar, SearchBar)

## Contributing

Contributions, bug reports or example additions are welcome. Open an issue or a pull request.

## References

- MDN: Animation Timeline API
- Can I Use / browser compatibility resources
