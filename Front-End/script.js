const form = document.getElementById("formFornecedor");
const lista = document.getElementById("listaFornecedores");

const API = "http://localhost:8080/fornecedores";

let idEditando = null;


form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const fornecedor = {
        razaoSocial: document.getElementById("razaoSocial").value,
        segmento: document.getElementById("segmento").value,
        prazoEntrega: Number(document.getElementById("prazo").value),
        ativo: document.getElementById("ativo").value === "Sim"
    };
    try {

        let resposta;
        if (idEditando !== null) {

            resposta = await fetch(`${API}/${idEditando}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(fornecedor)
            });

            if (!resposta.ok) {
                throw new Error("Erro ao editar fornecedor.");
            }

            alert("Fornecedor editado com sucesso!");

            idEditando = null;

            form.querySelector("button[type='submit']").textContent =
                "Cadastrar Fornecedor";

        }
        else {

            resposta = await fetch(API, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(fornecedor)
            });

            if (!resposta.ok) {
                throw new Error("Erro ao cadastrar fornecedor.");
            }

            alert("Fornecedor cadastrado com sucesso!");
        }
        form.reset();
        carregarFornecedores();
    } catch (erro) {
        console.error(erro);
        alert(erro.message);
    }
});
async function carregarFornecedores() {
    try {
        const resposta = await fetch(API);
        if (!resposta.ok) {
            throw new Error("Erro ao buscar fornecedores.");
        }
        const fornecedores = await resposta.json();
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
                    <p>
                        <strong>Segmento:</strong>
                        ${fornecedor.segmento}
                    </p>
                    <p>
                        <strong>Prazo:</strong>
                        ${fornecedor.prazoEntrega} dias
                    </p>
                    <p>
                        <strong>Status:</strong>
                        <span class="${fornecedor.ativo ? "ativo" : "inativo"}">
                            ${fornecedor.ativo ? "Ativo" : "Inativo"}
                        </span>
                    </p>
                    <div class="acoes">
                        <button
                            type="button"
                            class="btn-editar"
                            onclick="editarFornecedor(${fornecedor.id})">
                            Editar
                        </button>
                        <button
                            type="button"
                            class="btn-excluir"
                            onclick="excluirFornecedor(${fornecedor.id})">
                            Excluir
                        </button>
                    </div>
                </div>
            `;
        });
    } catch (erro) {
        console.error(erro);
        lista.innerHTML = `
            <p style="color:red">
                Erro ao carregar fornecedores.
            </p>
        `;
    }
}
async function editarFornecedor(id) {

    try {
        const resposta = await fetch(`${API}`);
        const fornecedores = await resposta.json();
        const fornecedor = fornecedores.find(f => f.id === id);
        if (!fornecedor) {
            alert("Fornecedor não encontrado.");
            return;
        }
        document.getElementById("razaoSocial").value =
            fornecedor.razaoSocial;
        document.getElementById("segmento").value =
            fornecedor.segmento;
        document.getElementById("prazo").value =
            fornecedor.prazoEntrega;
        document.getElementById("ativo").value =
            fornecedor.ativo ? "Sim" : "Não";
        idEditando = id;
        form.querySelector("button[type='submit']").textContent =
            "Salvar Alteração";
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    } catch (erro) {
        console.error(erro);
        alert("Erro ao carregar fornecedor.");
    }
}
async function excluirFornecedor(id) {
    if (!confirm("Deseja realmente excluir este fornecedor?")) {
        return;
    }
    try {
        const resposta = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });
        if (!resposta.ok) {
            throw new Error("Erro ao excluir fornecedor.");
        }
        alert("Fornecedor excluído com sucesso!");
        carregarFornecedores();
    } catch (erro) {
        console.error(erro);
        alert(erro.message);
    }
}
carregarFornecedores();