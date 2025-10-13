import { useEffect, useRef } from "react";

const Hero = () => {
  const videoRef = useRef();

  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = 2;
  }, []);

  return (
    <section id="hero">
      <div>
        <h1>MacBook Pro</h1>
        <img src="/title.png" alt="MacBook Title" />
      </div>

      <video ref={videoRef} src="/videos/hero.mp4" autoPlay muted playsInline />
      <button>Buy</button>
      <p>from $1596 or $133/mo for 12 months</p>
    </section>
  );
};

export default Hero;

// useRef() creates an object like { current: undefined } that stays the same between renders.
// When linked to an element with ref={videoRef}, React sets videoRef.current = <video> after render.
// React automatically fills in the .current property with the actual DOM element after the component renders.
// So now it becomes:
// videoRef = { current: <video ...> }
// This allows direct access to the real DOM element (e.g., play, pause, change speed) without re-rendering.
// In useEffect(), we set videoRef.current.playbackRate = 2 to make the video play twice as fast.
// useRef is the React way to interact with DOM elements or store mutable values that shouldn’t trigger re-renders.

// more explanation in notion
