let chartMMS = null;

function factorial(n) {
    return n <= 1 ? 1 : n * factorial(n - 1);
}

function calcularMMS() {
    const lambda = parseFloat(document.getElementById("lambda").value);
    const mu = parseFloat(document.getElementById("mu").value);
    const s = parseInt(document.getElementById("s").value);

    if (lambda <= 0 || mu <= 0 || s <= 0) {
        alert("Todos los valores deben ser mayores que 0.");
        return;
    }

    const a = lambda / mu;
    const rho = a / s;

    if (rho >= 1) {
        alert("Sistema inestable: λ ≥ sμ.");
        return;
    }

    // Cálculo P0 para M/M/s
    let sum = 0;
    for (let k = 0; k < s; k++) {
        sum += Math.pow(a, k) / factorial(k);
    }

    const lastTerm = (Math.pow(a, s) / factorial(s)) * (1 / (1 - rho));
    const P0 = 1 / (sum + lastTerm);

    // Erlang C
    const C = (Math.pow(a, s) / factorial(s)) * (1 / (1 - rho)) * P0;

    // Metrics
    const Lq = (C * rho) / Math.pow(1 - rho, 2);
    const L = Lq + a;
    const Wq = Lq / lambda;
    const W = Wq + (1 / mu);

    let html = `
        <div class="result-row"><strong>ρ:</strong> ${rho.toFixed(5)} — Factor de utilización</div>
        <div class="result-row"><strong>P0:</strong> ${P0.toFixed(5)} — Probabilidad sistema vacío</div>
        <div class="result-row"><strong>Erlang C:</strong> ${C.toFixed(5)} — Espera en cola</div>
        <div class="result-row"><strong>Lq:</strong> ${Lq.toFixed(5)} — Clientes en cola</div>
        <div class="result-row"><strong>L:</strong> ${L.toFixed(5)} — Clientes en sistema</div>
        <div class="result-row"><strong>Wq:</strong> ${Wq.toFixed(5)} — Tiempo en cola</div>
        <div class="result-row"><strong>W:</strong> ${W.toFixed(5)} — Tiempo total</div>
    `;

    document.getElementById("result-content").innerHTML = html;

    // === GRAFICAR Pn ===
    const maxN = s + 5;  
    let labels = [];
    let dataPn = [];

    for (let n = 0; n <= maxN; n++) {
        let Pn;
        if (n < s) {
            Pn = (Math.pow(a, n) / factorial(n)) * P0;
        } else {
            Pn = (Math.pow(a, n) / (factorial(s) * Math.pow(s, n - s))) * P0;
        }

        labels.push(n);
        dataPn.push(Pn.toFixed(5));
    }

    const ctx = document.getElementById("chartPn");

    if (chartMMS) chartMMS.destroy();

    chartMMS = new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Pn",
                data: dataPn,
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            }
        }
    });
}
