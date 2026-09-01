let registros = [];

const calcular = (a, b, op) => {
  if (op === "suma") return a + b;
  if (op === "resta") return a - b;
  if (op === "mult") return a * b;
  if (op === "div") {
    if (b === 0) throw new Error("division entre cero no permitida");
    return a / b;
  }
  throw new Error("operacion desconocida");
};

const signos = { suma: "+", resta: "-", mult: "x", div: "/" };

const actualizarHistorial = () => {
  const ol = $("#listaHistorial");
  ol.html("");
  registros.forEach((r) => ol.append(`<li>${r}</li>`));
  console.log("Historial actual:", registros);
};

$("#formCalc").on("submit", function (e) {
  e.preventDefault();

  const a = parseFloat($("#valorA").val());
  const b = parseFloat($("#valorB").val());
  const op = $("#tipoOp").val();

  console.log("Se pidio calcular", op, "con", a, b);

  if (isNaN(a) || isNaN(b)) {
    $("#salida").removeClass("ok").addClass("mal").text("Ingresa dos números válidos");
    console.log("Entrada invalida");
    return;
  }

  try {
    const resultado = calcular(a, b, op);
    const { suma, resta, mult, div } = signos; // destructuring pedido en el enunciado
    const texto = `${a} ${signos[op]} ${b} = ${resultado}`;

    $("#salida").removeClass("mal").addClass("ok").text(texto);
    console.log("Resultado obtenido:", resultado);

    registros.unshift(texto);
    actualizarHistorial();
  } catch (err) {
    $("#salida").removeClass("ok").addClass("mal").text(err.message);
    console.log("Error en el calculo:", err.message);

    registros.unshift("Error: " + err.message);
    actualizarHistorial();
  }
});
