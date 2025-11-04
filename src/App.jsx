import { useState } from "react";
import Login from "./components/Login";
import AddSensorReading from "./components/LecturaSensor";
import { LogOut, Sprout } from "lucide-react";

function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header con logout */}
      <header className="bg-gradient-to-r from-green-700 to-green-600 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo y nombre */}
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 p-2 rounded-lg">
                <Sprout size={24} className="text-white" />
              </div>
              <h1 className="text-xl font-bold">AgroMAGU®</h1>
            </div>

            {/* Usuario y logout */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-sm font-semibold">
                    {user ? user.charAt(0).toUpperCase() : "U"}
                  </span>
                </div>
                <span className="text-sm">Hola, {user}</span>
              </div>

              <button
                onClick={() => setUser(null)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                title="Cerrar sesión"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main>
        <AddSensorReading />
      </main>

      {/* Footer */}
      <footer className="bg-green-700 text-white text-center py-4 mt-8">
        <p className="text-sm">
          AgroMAGU® - Sistema Inteligente de Gestión Agrícola
        </p>
      </footer>
    </div>
  );
}

export default App;
