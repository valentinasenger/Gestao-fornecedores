const API = "http://localhost:8080/fornecedores";

const form = document.getElementById("formFornecedor");
const lista = document.getElementById("listaFornecedores");
const mensagem = document.getElementById("mensagem");

async function carregar() {
    try {
        const resposta = await fetch(API);

        if (!resposta.ok) {
            throw new Error("Erro: " + resposta.status);
        }

        const fornecedores = await resposta.json();

        lista.innerHTML = "";

        if (fornecedores.length === 0) {
            lista.innerHTML = `<p class="vazio">Nenhum fornecedor cadastrado.</p>`;
            return;
        }

        fornecedores.forEach(f => {
            lista.innerHTML += `
                <div class="fornecedor">
                    <h3>${f.razaoSocial}</h3>
                    <p><b>ID:</b> ${f.id}</p>
                    <p><b>Segmento:</b> ${f.segmento}</p>
                    <p><b>Prazo:</b> ${f.prazoEntrega} dias</p>
                    <p><b>Status:</b> ${f.ativo ? "Ativo" : "Inativo"}</p>

                    <div class="acoes">
                        <button class="btn-editar" onclick="editar(${f.id})">
                            Editar
                        </button>

                        <button class="btn-excluir" onclick="excluir(${f.id})">
                            Excluir
                        </button>
                    </div>
                </div>
            `;
        });

    } catch (erro) {
        console.error(erro);
        lista.innerHTML = `<p class="vazio">Erro ao carregar fornecedores.</p>`;
    }
}

form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const fornecedor = {
        razaoSocial: document.getElementById("razaoSocial").value,
        segmento: document.getElementById("segmento").value,
        prazoEntrega: Number(document.getElementById("prazo").value),
        ativo: document.getElementById("ativo").value === "Sim"
    };

    const resposta = await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(fornecedor)
    });

    if (resposta.ok) {
        mensagem.textContent = "Fornecedor cadastrado!";
        mensagem.style.color = "green";
        form.reset();
        carregar();
    }
});

async function excluir(id) {
    if (confirm("Deseja excluir este fornecedor?")) {
        await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        carregar();
    }
}

carregar();