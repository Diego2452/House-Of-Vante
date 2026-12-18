"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Spheres3D = dynamic(() => import("./Spheres3D"), { ssr: false });

/** Capa fija detrás del contenido del inicio. Se carga después del primer pintado para no frenar la página. */
export function SpheresBackdrop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setShow(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      {show && <Spheres3D />}
    </div>
  );
}
