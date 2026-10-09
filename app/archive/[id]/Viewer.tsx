"use client";

import { useEffect, useRef, useState } from "react";

interface ViewerProps {
  tileSource: any;
}

export default function Viewer({ tileSource }: ViewerProps) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let viewerInstance: any = null;

    // Load OpenSeadragon only in the browser
    import("openseadragon").then((OpenSeadragonModule) => {
      const OpenSeadragon = OpenSeadragonModule.default || OpenSeadragonModule;

      if (!viewerRef.current) return;

      viewerInstance = OpenSeadragon({
        element: viewerRef.current,
        prefixUrl:
          "https://cdnjs.cloudflare.com/ajax/libs/openseadragon/4.1.0/images/",
        tileSources: tileSource,
        showNavigationControl: true,
        showNavigator: true,
        navigatorPosition: "BOTTOM_RIGHT",
        navigatorSizeRatio: 0.2,
        animationTime: 0.5,
        blendTime: 0.1,
        maxZoomPixelRatio: 2.5,
        defaultZoomLevel: 1,
        minZoomLevel: 0.8,
      });

      setIsLoaded(true);
    });

    return () => {
      if (viewerInstance && typeof viewerInstance.destroy === "function") {
        viewerInstance.destroy();
      }
    };
  }, [tileSource]);

  return (
    <div className="relative w-full h-[620px] bg-[#1A1816] rounded-xl overflow-hidden border border-[#3D3730]">
      <div ref={viewerRef} className="w-full h-full" />
      {isLoaded ? (
        <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded text-[11px] text-[#D8CFB4] border border-white/10 pointer-events-none">
          Scroll to Zoom • Drag to Pan
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-xs text-[#A89F91]">
          Initializing deep-zoom manuscript canvas...
        </div>
      )}
    </div>
  );
}
