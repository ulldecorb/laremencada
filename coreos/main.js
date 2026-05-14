// 📦 Dades
const collections = {
  'Basto-Espasa': [
    ['Remença Bastó','Soldat Espasa'],
    ['Entra corrents, M de T','P5 Exp dreta i gira sobre si mateix seguint la inercia de la expulsió'],
    ['','R½'],
    ['P3 Exp. amunt',''],
    ['T inf dret','P1'],
    ['T½ esq','P3'],
    ['T½ dret','P4'],
    ['T inf esq','P2'],
    ['M de T','P6 Exp. esq'],
    ['','T caps'],
    ['Esquiva ajupint','T peus'],
    ['Esquiva saltant','R½'],
    ['P3 exp sup',''],
    ['Revés diagonal','Esquiva lateral + Empenta'],
    ['Tornar a','començar ♻'],
  ],
  'Espasa-Espasa': [
    ['Remença Espasa','Soldat Espasa'],
    ['Entra corrents, M de T','P5 Exp dreta i gira sobre si mateix seguint la inercia de la expulsió'],
    ['','R½'],
    ['P3 Exp. amunt',''],
    ['T inf','P1'],
    ['R½','P3'],
    ['T½','P4'],
    ['R inf','P2'],
    ['M de T','P6 Exp. esq'],
    ['','T caps'],
    ['Esquiva ajupint','T peus'],
    ['Esquiva saltant','R½'],
    ['P3 exp sup',''],
    ['Revés diagonal','Esquiva lateral + Empenta'],
    ['Tornar a','començar ♻'],
  ],
  'Espasa-Espasa+Daga': [
    ['Soldat Espasa','Remença Espasa+Daga'],
    ['Entra corrent M de T','P5 Exp dreta + gir sobre si mateix'],
    ['','R½E T½D'],
    ['P3 Exp sup',''],
    ['T inf','P2D exp'],
    ['R½','P3E exp'],
    ['T½','P3D exp'],
    ['R inf','P2E exp'],
    ['M de T','P⚔ exp Daga esq'],
    ['','T caps'],
    ['Esquiva agupint','T peus Revés'],
    ['Esquiva saltant','T½E R½D'],
    ['P3 transport sup',''],
    ['Revés diagonal','E lateral dret'],
    ['Tornar a','començar ♻']
  ],
  'Mort Nicolau': [
    ['SICARI #1','NICOLAU','SICARI #2'],
    ['Tall diagonal E\nReves Diagonal D','Esquiva Esq\nCop cul a #1',''],
    ['Cau a terra','T½Dret a #2','P4E + P3D'],
    ['','T inf Dret a #2','P1E + P2D'],
    ['','Molinet de T','P⚔ Sup'],
    ['','T½Esq','P3E + P4D\nExp Sup'],
    ['','M de T a #1',''],
    ['P⚔ Sup','Cop al Ventre a #2','Rep cop\ni al terra'],
    ['','T½Esq a #1',''],
    ['P3E','T½Dret',''],
    ['P3D','',''],
    ['T Cap','Esquiva ajupint',''],
    ['','T peus a #1',''],
    ['Esquiva saltant','Aixeca\nT½Esq a #2','P3E + Expulsio amb Daga'],
    ['','Girant Eix Esquerre a #1',''],
    ['Puntes E&D al coll','Expulsió Sup','T½E + R½D'],
    ['','P½Esq + Exp',''],
    ['R½E + T½D','P½D + Exp',''],
    ['Girant sobre eix\nM de T E&D','','M de T E&D'],
    ['','P Sup','Mantenint E\nApunyala D'],
    ['Mantenint D\nApunyala E','💀','']
  ]
};

// 🎯 DOM
const board = document.getElementById("board");

const customSelect = document.getElementById("customSelect");
const currentValue = document.getElementById("currentValue");
const optionsContainer = document.getElementById("optionsContainer");

// 🚀 INIT
init();

function init(){
  populateCustomSelect();
  setupEvents();

  const firstCollection = Object.keys(collections)[0];

  setCurrentValue(firstCollection);
  renderCollection(firstCollection);
}

// 📌 Crear opcions
function populateCustomSelect(){

  Object.keys(collections).forEach(name => {

    const option = document.createElement("div");

    option.className = "select-option";
    option.textContent = name;

    option.addEventListener("click", () => {

      setCurrentValue(name);
      renderCollection(name);

      closeSelect();
    });

    optionsContainer.appendChild(option);
  });
}

// 🎧 Events globals
function setupEvents(){

  currentValue.addEventListener("click", toggleSelect);

  document.addEventListener("click", (e) => {

    if(!customSelect.contains(e.target)){
      closeSelect();
    }
  });
}

// 🔁 Toggle
function toggleSelect(){
  customSelect.classList.toggle("open");
}

// ❌ Tancar
function closeSelect(){
  customSelect.classList.remove("open");
}

// ✏ Valor actual
function setCurrentValue(value){

  currentValue.textContent = value;

  updateActiveOption(value);
}

// ⭐ Opció activa
function updateActiveOption(value){

  document
    .querySelectorAll(".select-option")
    .forEach(option => {

      option.classList.toggle(
        "active",
        option.textContent === value
      );
    });
}

// 🧱 Render
function renderCollection(name){

  const data = collections[name];

  clearBoard();

  setGridColumns(data[0].length);

  data.forEach((row, rowIndex) => {

    row.forEach((text, colIndex) => {

      const cell = createCell(text, rowIndex, colIndex, data[0].length);

      board.appendChild(cell);
    });
  });
}

// 🧹 Netejar
function clearBoard(){
  board.innerHTML = "";
}

// 🎛 Grid dinàmic
function setGridColumns(columns){

  board.style.gridTemplateColumns =
    `repeat(${columns}, 1fr)`;
}

// 🧱 Crear cell
function createCell(text, rowIndex, colIndex, dataLength){

  const div = document.createElement("div");

  div.className = "cell";
  div.textContent = text;

  if(rowIndex === 0){
    div.classList.add("head");
  }

  div.classList.add(
    colIndex % 2 === 0
      ? "even"
      : "odd"
  );


  return div;
}