import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import s from "./Flame.module.css";
const FlameCanvas = lazy(() => import("./FlameCanvas"));
class Boundary extends Component<{ children: ReactNode; onFail: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
let pausedDuringVisit = false;
export default function Flame() {
  const frame = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const fail = useCallback(() => setFailed(true), []);
  const show = useCallback(() => setReady(true), []);
  const running = enabled && visible && !failed && !paused;
  useEffect(() => {
    setPaused(pausedDuringVisit);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    function update() {
      setVisible(inView && !document.hidden);
    }
    function check() {
      if (motion.matches) {
        setEnabled(false);
        return;
      }
      try {
        const gl = document.createElement("canvas").getContext("webgl2");
        setEnabled(Boolean(gl));
        gl?.getExtension("WEBGL_lose_context")?.loseContext();
      } catch {
        fail();
      }
    }
    if (!frame.current || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(frame.current);
    check();
    motion.addEventListener("change", check);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", check);
      document.removeEventListener("visibilitychange", update);
    };
  }, [fail]);
  useEffect(() => {
    if (!running) {
      setReady(false);
      return;
    }
    if (!ready) {
      const timer = setTimeout(fail, 8000);
      return () => clearTimeout(timer);
    }
  }, [running, ready, fail]);
  return (
    <div ref={frame} className={s.frame}>
      <div
        aria-hidden
        className={s.stage}
        style={{ opacity: ready && running ? 1 : 0 }}
      >
        {running && (
          <Boundary onFail={fail}>
            <Suspense fallback={null}>
              <FlameCanvas onReady={show} onFail={fail} />
            </Suspense>
          </Boundary>
        )}
      </div>
      {enabled && !failed && (
        <button
          type="button"
          aria-label={paused ? "炎を再生" : "炎を停止"}
          onClick={() => {
            pausedDuringVisit = !paused;
            setPaused(!paused);
          }}
        >
          <span aria-hidden>{paused ? "▶" : "Ⅱ"}</span>
        </button>
      )}
    </div>
  );
}
