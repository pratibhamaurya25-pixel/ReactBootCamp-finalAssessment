if (import.meta.env.DEV && typeof globalThis !== "undefined") {
  const hook = globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__;

  if (!hook) {
    const noop = () => {};

    globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {
      supportsFiber: true,
      renderers: {},
      inject: noop,
      onCommitFiberRoot: noop,
      onCommitFiberUnmount: noop,
    };
  }

  if (typeof window !== "undefined") {
    window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = globalThis.__REACT_DEVTOOLS_GLOBAL_HOOK__;
  }
}
