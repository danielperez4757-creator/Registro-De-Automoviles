export default function CityBackground({ isNight }) {
  return (
    <div className="absolute inset-0 overflow-hidden">

      {/* CIELO ESTRELLAS (solo noche) */}
      {isNight && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-20 w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <div className="absolute top-24 left-1/3 w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
          <div className="absolute top-16 right-1/4 w-2 h-2 bg-white rounded-full animate-pulse"></div>
        </div>
      )}

      {/* EDIFICIOS */}
      <div className="absolute bottom-20 w-full flex justify-around items-end">

        {/* Edificio 1 */}
        <div className={`w-20 h-48 ${isNight ? "bg-gray-800" : "bg-gray-400"} relative`}>
          {isNight && (
            <>
              <div className="absolute top-4 left-3 w-3 h-3 bg-yellow-300"></div>
              <div className="absolute top-12 left-10 w-3 h-3 bg-yellow-300"></div>
              <div className="absolute top-20 left-5 w-3 h-3 bg-yellow-300"></div>
            </>
          )}
        </div>

        {/* Edificio 2 */}
        <div className={`w-24 h-60 ${isNight ? "bg-gray-900" : "bg-gray-500"} relative`}>
          {isNight && (
            <>
              <div className="absolute top-6 left-6 w-3 h-3 bg-yellow-300"></div>
              <div className="absolute top-18 left-14 w-3 h-3 bg-yellow-300"></div>
              <div className="absolute top-32 left-8 w-3 h-3 bg-yellow-300"></div>
            </>
          )}
        </div>

        {/* Edificio 3 */}
        <div className={`w-16 h-40 ${isNight ? "bg-gray-700" : "bg-gray-300"} relative`}>
          {isNight && (
            <>
              <div className="absolute top-8 left-4 w-3 h-3 bg-yellow-300"></div>
              <div className="absolute top-18 left-8 w-3 h-3 bg-yellow-300"></div>
            </>
          )}
        </div>
      </div>

      {/* ESTACIONAMIENTO */}
      <div className={`absolute bottom-0 w-full h-24 ${isNight ? "bg-gray-900" : "bg-gray-600"}`}>
        {/* Líneas de estacionamiento */}
        <div className="absolute top-4 w-full flex justify-around">
          <div className="w-1 h-16 bg-white opacity-60"></div>
          <div className="w-1 h-16 bg-white opacity-60"></div>
          <div className="w-1 h-16 bg-white opacity-60"></div>
          <div className="w-1 h-16 bg-white opacity-60"></div>
        </div>
      </div>
    </div>
  );
}