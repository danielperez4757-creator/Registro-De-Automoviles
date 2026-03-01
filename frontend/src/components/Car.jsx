import { useEffect, useRef } from "react";

export default function Car({ isNight }) {
  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const moveEye = (eye) => {
        if (!eye) return;

        const rect = eye.getBoundingClientRect();
        const eyeX = rect.left + rect.width / 2;
        const eyeY = rect.top + rect.height / 2;

        const deltaX = e.clientX - eyeX;
        const deltaY = e.clientY - eyeY;

        const angle = Math.atan2(deltaY, deltaX);
        const radius = 6;

        const pupil = eye.querySelector(".pupil");
        if (!pupil) return;

        pupil.style.transform = `
          translate(
            ${Math.cos(angle) * radius}px,
            ${Math.sin(angle) * radius}px
          )
        `;
      };

      moveEye(leftEyeRef.current);
      moveEye(rightEyeRef.current);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="relative w-40 h-24 transition-all duration-500">

      {/* Cuerpo */}
      <div
        className={`absolute bottom-0 w-full h-14 rounded-xl shadow-md transition-all duration-500 ${
          isNight ? "bg-blue-700" : "bg-blue-400"
        }`}
      ></div>

      {/* Ventana */}
      <div
        className={`absolute bottom-10 left-6 w-20 h-8 rounded-md transition-all duration-500 ${
          isNight ? "bg-blue-900" : "bg-blue-200"
        }`}
      ></div>

      {/* Ojos */}
      <div className="absolute bottom-14 left-10 flex gap-4">
        <div
          ref={leftEyeRef}
          className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow"
        >
          <div className="pupil w-3 h-3 bg-black rounded-full transition-transform duration-75"></div>
        </div>

        <div
          ref={rightEyeRef}
          className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow"
        >
          <div className="pupil w-3 h-3 bg-black rounded-full transition-transform duration-75"></div>
        </div>
      </div>

      {/* Llantas */}
      <div className="absolute bottom-0 left-6 w-6 h-6 bg-gray-800 rounded-full"></div>
      <div className="absolute bottom-0 right-6 w-6 h-6 bg-gray-800 rounded-full"></div>

      {/* Luces nocturnas */}
      {isNight && (
        <>
          {/* Luz delantera */}
          <div className="absolute bottom-6 right-0 w-6 h-2 bg-yellow-300 blur-sm rounded-full opacity-80"></div>

          {/* Luz trasera */}
          <div className="absolute bottom-6 left-0 w-4 h-2 bg-red-400 blur-sm rounded-full opacity-80"></div>
        </>
      )}
    </div>
  );
}