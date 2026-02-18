export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-8">
      <div className="flex flex-wrap gap-8 justify-center">
        
        {/* Card 1 - New York con efecto blur mejorado */}
        <div className="w-80 h-[600px] bg-white rounded-3xl border-4 border-white shadow-lg overflow-hidden relative">
          {/* Imagen que cubre toda la card */}
          <img 
            src="https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=600&fit=crop" 
            alt="New York"
            className="w-full h-full object-cover absolute inset-0"
          />
          
          {/* Efecto blur más pronunciado desde donde empiezan las letras */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 via-40% to-transparent"></div>
          
          {/* Icono corazón arriba a la derecha */}
          <div className="absolute top-4 right-4">
            <svg className="w-8 h-8 text-white opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
          </div>
          
          {/* Contenido sobre la imagen */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h2 className="text-white text-4xl font-bold mb-1">New York</h2>
            <p className="text-white text-lg opacity-80 mb-4">Economy</p>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-white opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
                <span className="text-white text-lg">from $120</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-white opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                </svg>
                <span className="text-white text-lg">JFK</span>
              </div>
            </div>
            
            <button className="w-full bg-white text-gray-800 py-3 rounded-full text-lg font-medium hover:bg-gray-100">
              Search flight
            </button>
          </div>
        </div>

        {/* Card 2 - San Francisco mejorada con mejor distribución */}
        <div className="w-80 h-[600px] bg-white rounded-3xl border-4 border-white shadow-lg overflow-hidden flex flex-col">
          {/* Imagen más grande */}
          <div className="flex-1 p-4">
            <img 
              src="https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=300&fit=crop" 
              alt="San Francisco"
              className="w-full h-full object-cover rounded-3xl"
            />
          </div>
          
          {/* Contenido centrado sin espacios */}
          <div className="px-6 pb-6">
            <h2 className="text-gray-900 text-4xl font-bold mb-1">San Francisco</h2>
            <p className="text-gray-400 text-lg mb-5">Premium economy</p>
            
            <div className="flex items-center gap-4 mb-5">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
                <span className="text-gray-700 text-lg">from $240</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                </svg>
                <span className="text-gray-700 text-lg">SFO</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="flex-1 bg-black text-white py-3 rounded-full text-lg font-medium hover:bg-gray-800">
                Search flight
              </button>
              <button className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-pink-200 hover:bg-pink-50">
                <svg className="w-6 h-6 text-pink-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
