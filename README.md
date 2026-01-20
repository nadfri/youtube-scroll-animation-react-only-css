CSS scroll animations with animation-timeline - NextJS

This project demonstrates scroll-driven animations using the CSS Animation Timeline API (animation-timeline / scroll timelines). Animations in this repo are driven with CSS only — no JavaScript required for the animation logic.

The app contains small, focused examples that show how to use scroll timelines to animate headers, inputs and hero sections.

**Watch the YouTube tutorial:** https://youtu.be/qhrKCjYrYYA

## Quick Start

Install dependencies and run the dev server:

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000 in your browser.

## Examples from this project

The following snippets are taken directly from the project components and show how the app uses scroll timelines.

- Header background fade: see [src/ui/Header/Header.css](src/ui/Header/Header.css)

```css
.Header {
  position: fixed;
  top: 0;
  height: 65px;
  width: 100%;
  padding-inline: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;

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

- Search bar shrink-on-scroll: see [src/ui/SearchBar/SearchBar.css](src/ui/SearchBar/SearchBar.css)

```css
.SearchBar {
  position: sticky;
  top: 0;
  width: 100%;
  height: 65px;
  margin-top: 350px;
  margin-bottom: 35px;
  display: flex;
  justify-content: center;
  align-items: center;

  /* reduce vertical padding as you scroll */
  animation: reduce-searchBar both linear;
  animation-timeline: scroll();
  animation-range: 350px 385px;
}

@keyframes reduce-searchBar {
  0% {
    padding-block: 0px;
  }
  100% {
    padding-block: 13px;
  }
}
```

This shrinks the search bar vertically over the same scroll window used by the header, keeping the transition coordinated.

- Hero (fixed background): see [src/ui/Hero/Hero.css](src/ui/Hero/Hero.css)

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

### JavaScript alternative (with-js branch)

If you prefer handling the scroll trigger in JavaScript, switch to the `with-js` branch (`git checkout with-js`). The header uses a `scroll` listener to toggle its class:

```tsx
const [isTop, setIsTop] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setIsTop(window.scrollY > 385);
  };

  window.addEventListener('scroll', handleScroll);

  handleScroll();

  return () => {
    window.removeEventListener('scroll', handleScroll);
  };
}, []);

return <header className={isTop ? 'Header black' : 'Header'}>...</header>;
```

This mirrors the CSS-driven behavior but can be extended with additional JS logic if needed.

## Notes on usage and support

- The project uses the `scroll()` timeline shorthand (supported in some implementations) and `animation-timeline` + `animation-range` to bind keyframe progress to scroll position.
- Browser support for the Animation Timeline API is evolving. Use `@supports` or conditional styles to provide fallbacks when native support is missing.

## Project structure

- `src/app` — Next.js routes and pages
- `src/ui` — reusable UI components and examples (Header, Hero, NavBar, SearchBar)

## References

- MDN: Animation Timeline API
- Can I Use / browser compatibility resources
