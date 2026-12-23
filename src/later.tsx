import type { ComponentType, JSX } from "preact";
import { useEffect, useState } from "preact/hooks";

/** Экран, который скачивается, только когда его открыли. */
export function later<P extends object>(load: () => Promise<ComponentType<P>>, wait: JSX.Element | null = null) {
  let ready: ComponentType<P> | null = null;
  return function Later(props: P) {
    const [C, setC] = useState<ComponentType<P> | null>(() => ready);
    useEffect(() => {
      let id = 0, live = true;
      // нет сети: пробуем снова каждые две секунды, пока экран открыт
      const get = () => { load().then((c) => { ready = c; if (live) setC(() => c); }).catch(() => { if (live) id = window.setTimeout(get, 2000); }); };
      if (!C) get();
      return () => { live = false; clearTimeout(id); };
    }, []);
    return C ? <C {...props} /> : wait;
  };
}
