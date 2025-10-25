document.addEventListener("DOMContentLoaded", function () {
  const calculateBtn = document.getElementById("calculate");
  const clearBtn = document.getElementById("clear");
  const resultDiv = document.getElementById("result");
  const forceValue = document.getElementById("force-value");
  const forceDirection = document.getElementById("force-direction");
  const keypadBtns = document.querySelectorAll(".keypad-btn");

  // Constante de Coulomb
  const k = 8.9875e9;

  // Factores de conversión
  const chargeFactors = {
    C: 1,
    mC: 1e-3,
    μC: 1e-6,
    nC: 1e-9,
  };

  const distanceFactors = {
    m: 1,
    cm: 0.01,
    mm: 0.001,
  };

  let currentInput = document.getElementById("q1");
  const inputs = [
    document.getElementById("q1"),
    document.getElementById("q2"),
    document.getElementById("distance"),
  ];

  function setActiveInput(input) {
    inputs.forEach((inp) => inp.classList.remove("active-input"));
    input.classList.add("active-input");
    currentInput = input;
  }
  setActiveInput(inputs[0]);

  keypadBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const value = this.getAttribute("data-value");
      const action = this.getAttribute("data-action");

      if (value) {
        if (value === "." && currentInput.value.includes(".")) {
          return;
        }

        if (currentInput.value === "" || currentInput.value === "0") {
          currentInput.value = value === "." ? "0." : value;
        } else {
          currentInput.value += value;
        }
      } else if (action) {
        switch (action) {
          case "clear":
            currentInput.value = "";
            break;
          case "backspace":
            currentInput.value = currentInput.value.slice(0, -1);
            if (currentInput.value === "") currentInput.value = "0";
            break;
          case "toggle-sign":
            if (currentInput.value.startsWith("-")) {
              currentInput.value = currentInput.value.substring(1);
            } else if (currentInput.value !== "0") {
              currentInput.value = "-" + currentInput.value;
            }
            break;
          case "next":
            const currentIndex = inputs.indexOf(currentInput);
            const nextIndex = (currentIndex + 1) % inputs.length;
            setActiveInput(inputs[nextIndex]);
            break;
        }
      }
    });
  });

  inputs.forEach((input) => {
    input.addEventListener("click", function () {
      setActiveInput(this);
    });
  });

  // Calcular la fuerza
  calculateBtn.addEventListener("click", function () {
    const q1 = parseFloat(document.getElementById("q1").value);
    const q2 = parseFloat(document.getElementById("q2").value);
    const distance = parseFloat(document.getElementById("distance").value);

    const q1Unit = document.getElementById("q1-unit").value;
    const q2Unit = document.getElementById("q2-unit").value;
    const distanceUnit = document.getElementById("distance-unit").value;

    if (isNaN(q1) || isNaN(q2) || isNaN(distance)) {
      alert("Por favor, ingresa valores válidos para todas las entradas.");
      return;
    }

    if (distance <= 0) {
      alert("La distancia debe ser mayor que cero.");
      return;
    }

    const q1Base = q1 * chargeFactors[q1Unit];
    const q2Base = q2 * chargeFactors[q2Unit];
    const distanceBase = distance * distanceFactors[distanceUnit];

    const force =
      (k * Math.abs(q1Base * q2Base)) / (distanceBase * distanceBase);

    let direction = "La fuerza es ";
    if (q1Base * q2Base > 0) {
      direction += "repulsiva (las cargas se repelen)";
    } else if (q1Base * q2Base < 0) {
      direction += "atractiva (las cargas se atraen)";
    } else {
      direction = "No hay fuerza (al menos una carga es cero)";
    }

    let formattedForce;
    if (force >= 1e3 || force < 1e-3) {
      formattedForce = force.toExponential(2) + " N";
    } else {
      formattedForce = force.toFixed(6) + " N";
    }

    forceValue.textContent = formattedForce;
    forceDirection.textContent = direction;
    resultDiv.classList.add("active");
  });

  clearBtn.addEventListener("click", function () {
    document.getElementById("q1").value = "";
    document.getElementById("q2").value = "";
    document.getElementById("distance").value = "";
    forceValue.textContent = "0 N";
    forceDirection.textContent = "";
    resultDiv.classList.remove("active");
    setActiveInput(inputs[0]);
  });
});
