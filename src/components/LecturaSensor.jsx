import { useState } from "react";
import {
  Sprout,
  Save,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

export default function LecturaSensor() {
  const [currentTime] = useState(new Date());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");

  const [formData, setFormData] = useState({
    nitrogeno: 0,
    fosforo: 0,
    potasio: 0,
    ph: 0,
    humedad: 0,
    temperatura: 0,
    luz_solar: 0,
  });

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: parseFloat(value) || 0,
    }));
  };

  const handleReset = () => {
    setFormData({
      nitrogeno: 0,
      fosforo: 0,
      potasio: 0,
      ph: 0,
      humedad: 0,
      temperatura: 0,
      luz_solar: 0,
    });
    setSubmitStatus(null);
    setStatusMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(
        "https://agromaguia-e6hratbmg2hraxdq.centralus-01.azurewebsites.net/api/lecturas?usuario_id=1",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Error al enviar la lectura");
      }

      const data = await response.json();
      setSubmitStatus("success");
      setStatusMessage("¡Lectura registrada exitosamente!");

      setTimeout(() => {
        handleReset();
      }, 2000);
    } catch (error) {
      console.error("Error al enviar lectura:", error);
      setSubmitStatus("error");
      setStatusMessage(error.message || "Error al conectar con el servidor");
    } finally {
      setIsSubmitting(false);
    }
  };

  const sensorFields = [
    {
      name: "nitrogeno",
      label: "Nitrógeno (N)",
      unit: "ppm",
      icon: "🌱",
      color: "#9dc575ff",
      min: 0,
      max: 100,
    },
    {
      name: "fosforo",
      label: "Fósforo (P)",
      unit: "ppm",
      icon: "🧪",
      color: "#6B9EBF",
      min: 0,
      max: 100,
    },
    {
      name: "potasio",
      label: "Potasio (K)",
      unit: "ppm",
      icon: "⚡",
      color: "#E8C662",
      min: 0,
      max: 100,
    },
    {
      name: "ph",
      label: "pH del Suelo",
      unit: "",
      icon: "🧪",
      color: "#A67C52",
      min: 0,
      max: 14,
      step: 0.1,
    },
    {
      name: "humedad",
      label: "Humedad",
      unit: "%",
      icon: "💧",
      color: "#4A6B2A",
      min: 0,
      max: 100,
    },
    {
      name: "temperatura",
      label: "Temperatura",
      unit: "°C",
      icon: "🌡️",
      color: "#FF6B6B",
      min: -10,
      max: 50,
    },
    {
      name: "luz_solar",
      label: "Luz Solar",
      unit: "%",
      icon: "☀️",
      color: "#FFD700",
      min: 0,
      max: 100,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-200 p-6">
      <header className="flex justify-between items-center mb-8 p-4 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg">
        <div>
          <h1 className="text-3xl font-bold text-green-800">AGROMAGU®</h1>
          <p className="text-gray-600">Registro de Lecturas del Sensor</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-semibold text-green-800">
            {currentTime.toLocaleDateString("es-ES", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <p className="text-gray-600">
            {currentTime.toLocaleTimeString("es-ES")}
          </p>
        </div>
      </header>

      {submitStatus && (
        <div
          className={`mb-6 p-4 rounded-xl shadow-lg flex items-center gap-3 ${
            submitStatus === "success"
              ? "bg-green-100 border-l-4 border-green-500"
              : "bg-red-100 border-l-4 border-red-500"
          }`}
        >
          {submitStatus === "success" ? (
            <CheckCircle2 className="text-green-600" size={24} />
          ) : (
            <AlertCircle className="text-red-600" size={24} />
          )}
          <p
            className={`font-semibold ${
              submitStatus === "success" ? "text-green-800" : "text-red-800"
            }`}
          >
            {statusMessage}
          </p>
        </div>
      )}

      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg border-l-4 border-green-700">
        <div className="flex items-center mb-6">
          <div className="w-12 h-12 bg-green-700 rounded-full flex items-center justify-center mr-3">
            <Sprout className="text-white" size={24} />
          </div>
          <h2 className="text-2xl font-bold text-green-800">
            Ingresar Nueva Lectura
          </h2>
        </div>

        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {sensorFields.map((field) => (
              <div
                key={field.name}
                className="bg-gradient-to-br from-white to-gray-50 p-5 rounded-xl shadow-md border-l-4 hover:shadow-lg transition-shadow"
                style={{ borderLeftColor: field.color }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{field.icon}</span>
                    <label className="text-sm font-semibold text-gray-700">
                      {field.label}
                    </label>
                  </div>
                  <span
                    className="text-xs font-bold px-2 py-1 rounded"
                    style={{
                      backgroundColor: `${field.color}20`,
                      color: field.color,
                    }}
                  >
                    {field.unit}
                  </span>
                </div>

                <input
                  type="number"
                  value={formData[field.name]}
                  onChange={(e) =>
                    handleInputChange(field.name, e.target.value)
                  }
                  min={field.min}
                  max={field.max}
                  step={field.step || 1}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-700 focus:ring-2 focus:ring-green-200 outline-none transition-all text-lg font-semibold"
                  style={{ color: field.color }}
                />

                <div className="mt-2 flex justify-between text-xs text-gray-500">
                  <span>Min: {field.min}</span>
                  <span>Max: {field.max}</span>
                </div>

                <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min(
                        (formData[field.name] / field.max) * 100,
                        100
                      )}%`,
                      backgroundColor: field.color,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-end">
            <button
              onClick={handleReset}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-semibold shadow-md"
              disabled={isSubmitting}
            >
              <RefreshCw size={20} />
              Limpiar Formulario
            </button>

            <button
              onClick={handleSubmit}
              className="flex items-center justify-center gap-2 px-8 py-3 bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              <Save size={20} />
              {isSubmitting ? "Guardando..." : "Guardar Lectura"}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded-xl">
        <div className="flex items-start gap-3">
          <AlertCircle className="text-blue-600 flex-shrink-0 mt-1" size={20} />
          <div className="text-sm text-blue-800">
            <p className="font-semibold mb-1">Información importante:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Todos los campos son obligatorios</li>
              <li>
                Los valores deben estar dentro de los rangos especificados
              </li>
              <li>La lectura se registrará con la fecha y hora actuales</li>
              <li>Usuario: ID #1 (Sensor #027)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
