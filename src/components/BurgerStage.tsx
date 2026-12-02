"use client";

import dynamic from "next/dynamic";

// WebGL only exists in the browser, so skip server rendering.
const BurgerScene = dynamic(() => import("./burger/BurgerScene"), {
  ssr: false,
});

export default function BurgerStage() {
  return <BurgerScene />;
}
