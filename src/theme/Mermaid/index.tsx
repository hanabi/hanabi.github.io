import Mermaid from "@theme-original/Mermaid";
import type { ReactNode } from "react";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ReactZoomPanPinchContentRef } from "react-zoom-pan-pinch";
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";

interface Props {
  readonly value: string;
}

const CONFIG = { scroll_step: 0.5 } as const;

interface Size {
  readonly width: number;
  readonly height: number;
}

function useSize(ref: React.RefObject<HTMLElement | null>): Size {
  const [size, setSize] = useState<Size>({
    width: 1,
    height: 1,
  });
  useLayoutEffect(() => {
    const r = ref.current;
    if (r === null) {
      throw new Error("Failed to get the current reference.");
    }
    const observer = new ResizeObserver(() => {
      const rect = r.getBoundingClientRect();
      setSize(rect);
    });
    observer.observe(r);
    return () => {
      observer.disconnect();
    };
  }, [ref]);
  return size;
}

export default function MermaidWrapper(props: Props): ReactNode {
  const container = useRef<HTMLDivElement>(null);
  const containerSize = useSize(container);

  const chart = useRef<HTMLDivElement>(null);
  const chartSize = useSize(chart);

  const transformWrapper = useRef<ReactZoomPanPinchContentRef>(null);

  useEffect(() => {
    if (transformWrapper.current !== null && chart.current !== null) {
      // `useEffect` callbacks cannot be async.
      transformWrapper.current
        .zoomToElement(chart.current, undefined, 0)
        // eslint-disable-next-line unicorn/prefer-await
        .catch((error: unknown) => {
          console.error("Failed to zoom to the Mermaid chart:", error);
        });
    }
  }, [containerSize, chartSize]);

  return (
    <>
      <div ref={container}>
        <TransformWrapper
          ref={transformWrapper}
          wheel={{ step: CONFIG.scroll_step }}
        >
          <TransformComponent
            wrapperStyle={{
              aspectRatio: chartSize.width / chartSize.height,
              maxHeight: "75vh",
              width: "100%",
            }}
          >
            <div ref={chart}>
              <Mermaid {...props} />
            </div>
          </TransformComponent>
        </TransformWrapper>
      </div>
    </>
  );
}
