const form = document.getElementById("formFornecedor");
const lista = document.getElementById("listaFornecedores");

const API = "http://localhost:8080/fornecedores";

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const fornecedor = {
        razaoSocial: document.getElementById("razaoSocial").value,
        segmento: document.getElementById("segmento").value,
        prazoEntrega: Number(document.getElementById("prazo").value),
        ativo: document.getElementById("ativo").value === "Sim"
    };

    try {
        const response = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(fornecedor)
        });

        if (!response.ok) {
            const erro = await response.text();
            throw new Error(erro);
        }

        alert("Fornecedor cadastrado com sucesso!");

        form.reset();
        carregarFornecedores();

    } catch (erro) {
        console.error(erro);
        alert("Erro ao cadastrar fornecedor!");
    }
});

async function carregarFornecedores() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Erro ao buscar fornecedores");
        }

        const fornecedores = await response.json();

        lista.innerHTML = "";

        if (fornecedores.length === 0) {
            lista.innerHTML = `
                <p class="vazio">
                    Nenhum fornecedor cadastrado.
                </p>
            `;
            return;
        }

        fornecedores.forEach(fornecedor => {
            lista.innerHTML += `
                <div class="fornecedor">

                    <h3>${fornecedor.razaoSocial}</h3>

                    <p><strong>ID:</strong> ${fornecedor.id}</p>

                    <p><strong>Segmento:</strong> ${fornecedor.segmento}</p>

                    <p><strong>Prazo:</strong> ${fornecedor.prazoEntrega} dias</p>

                    <p>
                        <strong>Status:</strong>
                        <span class="${fornecedor.ativo ? "ativo" : "inativo"}">
                            ${fornecedor.ativo ? "Ativo" : "Inativo"}
                        </span>
                    </p>

                    <button 
                        class="btn-excluir"
                        onclick="excluirFornecedor(${fornecedor.id})">
                        Excluir
                    </button>

                </div>
            `;
        });

    } catch (erro) {
        console.error(erro);
        lista.innerHTML = `
            <p style="color:red">
                Não foi possível carregar os fornecedores.
            </p>
        `;
    }
}

async function excluirFornecedor(id) {
    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Erro ao excluir");
        }

        carregarFornecedores();

    } catch (erro) {
        console.error(erro);
        alert("Erro ao excluir fornecedor!");
    }
}

carregarFornecedores();