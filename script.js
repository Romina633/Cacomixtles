// 👉 Tu enlace de Teachable Machine
const MODEL_URL = "https://teachablemachine.withgoogle.com/models/mI6ggQ3LU/";
let model, maxPredictions;

// Inicializar modelo
async function init() {
  const modelURL = MODEL_URL + "model.json";
  const metadataURL = MODEL_URL + "metadata.json";

  model = await tmImage.load(modelURL, metadataURL);
  maxPredictions = model.getTotalClasses();
  console.log("Modelo cargado correctamente ✅");
}

// Analizar la imagen subida
async function predict() {
  const inputImage = document.getElementById("inputImage").files[0];
  const resultBox = document.getElementById("result");

  if (!inputImage) {
    resultBox.innerHTML = "⚠️ Por favor, selecciona una imagen primero.";
    return;
  }

  // Crear objeto imagen
  const img = document.createElement("img");
  img.src = window.URL.createObjectURL(inputImage); // 👈 usamos window.URL para evitar conflicto

  img.onload = async () => {
    resultBox.innerHTML = "🔍 Analizando imagen...";

    // Predicción con el modelo
    const prediction = await model.predict(img);
    console.log(prediction);

    // Mostrar todas las predicciones con porcentajes
    let html = "<h3>Resultados:</h3>";
    prediction.forEach(p => {
      html += `${p.className}: ${(p.probability * 100).toFixed(2)}% <br>`;
    });

    // Mostrar resultado junto con la imagen subida
    resultBox.innerHTML = `
      ${html}
      <br>
      <img src="${img.src}" alt="Imagen subida">
    `;
  };
}

// Esperar a que cargue la página
window.onload = function() {
  init();
  const analyzeBtn = document.getElementById("analyzeBtn");
  analyzeBtn.addEventListener("click", predict);
};
