let chartPn = null;

function calcularMM1() {
    const lambda = parseFloat(document.getElementById("lambda").value);
    const mu = parseFloat(document.getElementById("mu").value);
    const n = parseInt(document.getElementById("n").value);

    if (lambda <= 0 || mu <= 0) {
        alert("Lambda y Mu deben ser mayores que cero.");
        return;
    }

    const rho = lambda / mu;

    if (rho >= 1) {
        alert("El sistema es inestable: λ ≥ μ.");
        return;
    }

    const P0 = 1 - rho;

    let html = `
        <div class="result-row"><strong>ρ:</strong> ${rho.toFixed(5)} — Probabilidad de ocupación</div>
        <div class="result-row"><strong>P0:</strong> ${P0.toFixed(5)} — Sistema vacío</div>
    `;

    // Generación tabla Pn
    let labels = [];
    let dataPn = [];
    let tableHtml = '';

    if (!isNaN(n) && n >= 0) {
        tableHtml += `
            <h4 style="text-align:center; margin-top:20px;">Tabla de probabilidades Pn</h4>
            <div class="table-wrapper" style="overflow:auto;">
            <table border="1" width="100%" cellpadding="6" style="border-collapse: collapse; text-align:center;">
                <tr style="background:#eef3ff;">
                    <th>n</th>
                    <th>Pn</th>
                </tr>
        `;

        for (let k = 0; k <= n; k++) {
            const Pk = (1 - rho) * Math.pow(rho, k);

            labels.push(k);
            dataPn.push(Number(Pk.toFixed(5)));

            tableHtml += `
                <tr>
                    <td>${k}</td>
                    <td>${Pk.toFixed(5)}</td>
                </tr>
            `;
        }

        html += `</table>`;
    }

    // Métricas del sistema
    const Lq = (rho * rho) / (1 - rho);
    const L = rho / (1 - rho);
    const Wq = Lq / lambda;
    const W = 1 / (mu - lambda);

    html += `
        <div class="result-row"><strong>Lq:</strong> ${Lq.toFixed(5)} — Clientes en cola</div>
        <div class="result-row"><strong>L:</strong> ${L.toFixed(5)} — Clientes en sistema</div>
        <div class="result-row"><strong>Wq:</strong> ${Wq.toFixed(5)} — Tiempo esperado en cola</div>
        <div class="result-row"><strong>W:</strong> ${W.toFixed(5)} — Tiempo esperado en sistema</div>
    `;

 
    html += tableHtml;

    document.getElementById("result-content").innerHTML = html;

    
    const ctx = document.getElementById("chartPn");

    if (chartPn) chartPn.destroy();

    chartPn = new Chart(ctx, {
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
