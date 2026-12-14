const usuarioLogado = localStorage.getItem("usuarioLogado");
if (!usuarioLogado) {
    window.location.href = "index.html";
}

const boasVindas = document.getElementById("boasVindas");
if (boasVindas) {
    boasVindas.textContent = `Olá, ${usuarioLogado}`;
}

const btnSair = document.getElementById("btnSair");
if (btnSair) {
    btnSair.addEventListener("click", function () {
        localStorage.removeItem("usuarioLogado");
        window.location.href = "index.html";
    });
}

const totalAlunosEl = document.getElementById("totalAlunos");
if (totalAlunosEl) {
    const alunos = JSON.parse(localStorage.getItem("alunos")) || [];
    totalAlunosEl.textContent = alunos.length;
}
