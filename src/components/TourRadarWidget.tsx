import { useEffect, useRef } from "react";

const TOURRADAR_LOADER_SRC = "https://assets.api.b2b.tourradar.com/widgets/loader.mjs";
const TOURRADAR_OPERATOR = "21293";
const TOURRADAR_DOMAIN = "morocco-flawless-travels.secure.tourradar.com";

// Track whether the TourRadar loader module has already been injected so
// multiple widget instances on the same page only load the script once.
let loaderInjected = false;

function injectTourRadarLoader() {
  if (loaderInjected) return;
  if (typeof document === "undefined") return;
  const existing = document.querySelector(`script[src="${TOURRADAR_LOADER_SRC}"]`);
  if (existing) {
    loaderInjected = true;
    return;
  }
  const script = document.createElement("script");
  script.async = true;
  script.type = "module";
  script.src = TOURRADAR_LOADER_SRC;
  document.head.appendChild(script);
  loaderInjected = true;
}

interface TourRadarWidgetProps {
  variant: "large" | "small";
  className?: string;
  /**
   * Optional uniform scale factor applied to the widget (e.g. 0.75 renders
   * the widget at 75% of its natural size). The container width is widened
   * by 1/scale so the scaled widget still fills its column without clipping.
   */
  scale?: number;
}

/**
 * Renders a TourRadar operator reviews/trust widget.
 *
 * The widget is a custom web component (`<x-tr-operator-reviews>`) that is
 * upgraded by the TourRadar loader module. We create the element imperatively
 * and append it to a container div via ref — this is the most reliable way to
 * integrate third-party custom elements in React, since it avoids attribute
 * serialization issues and ensures the loader upgrades the real DOM node.
 */
export function TourRadarWidget({ variant, className, scale }: TourRadarWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear any previous content (e.g. StrictMode double-invoke).
    container.innerHTML = "";

    // Create the custom element imperatively.
    const el = document.createElement("x-tr-operator-reviews");
    el.setAttribute("domain", TOURRADAR_DOMAIN);
    el.setAttribute("variant", variant);
    el.setAttribute("operator", TOURRADAR_OPERATOR);
    el.style.display = "block";
    el.style.width = "100%";
    el.style.margin = "0 auto";

    container.appendChild(el);

    // Inject the loader so the custom element gets upgraded. If the loader
    // is already defined, the element auto-upgrades on append.
    injectTourRadarLoader();

    return () => {
      container.innerHTML = "";
    };
  }, [variant]);

  const scaleStyle = scale
    ? {
        transform: `scale(${scale})`,
        transformOrigin: "top left" as const,
        width: `${100 / scale}%`,
      }
    : undefined;

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ display: "flex", justifyContent: "center", width: "100%", ...scaleStyle }}
    />
  );
}
