const TATOO_LIST = ["un ancla", "una mariposa", "un árbol", "un lobo", "un león", "un barco", "una brújula", "una serpiente", "un mandala"];
const getTatoo = () => {
  const index = Math.floor(Math.random() * TATOO_LIST.length);
  return TATOO_LIST[index];
};

const BODY_PART_LIST = ["el antebrazo", "el cuello", "la cara", "el bíceps", "el hombro", "el tobillo", "la mano", "el abdomen", "el pecho", "la espalda"];
const getBodyPart = () => {
  const index = Math.floor(Math.random() * BODY_PART_LIST.length);
  return BODY_PART_LIST[index];
};

const TATOO_STYLE_LIST = ["japonés tradicional", "tradicional", "surrealista", "minimalista", "blackwork", "linework"];
const getTatooStyle = () => {
  const index = Math.floor(Math.random() * TATOO_STYLE_LIST.length);
  return TATOO_STYLE_LIST[index];
};

const getRandomTatoo = () => {
  const tatoo = getTatoo();
  const bodyPart = getBodyPart();
  const tatooStyle = getTatooStyle();
  const mensaje = `Te vas a tatuar ${tatoo} en ${bodyPart} estilo ${tatooStyle}`;
  
  console.log(mensaje);
  document.getElementById("resultado").textContent = mensaje;
};
