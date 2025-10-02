const precio = 1000;

document.getElementById("sumar").addEventListener("click", () => {
  const cantidad = document.querySelector(".cantidad");
  let sumar = Number(cantidad.innerHTML);
  sumar = sumar + 1;
  cantidad.innerHTML = sumar;

  const total = document.querySelector(".precioTotal");
  total.innerHTML = sumar * precio;
});

document.getElementById("restar").addEventListener("click", () => {
  const cantidad = document.querySelector(".cantidad");
  let restar = Number(cantidad.innerHTML);

  if (restar > 0) {
    restar = restar - 1;
    cantidad.innerHTML = restar;

    const total = document.querySelector(".precioTotal");
    total.innerHTML = restar * precio;
  }
});
