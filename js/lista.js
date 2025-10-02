function carregarProdutos() {
    const tabela = document.getElementById("tabelaProdutos");
    let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
    tabela.innerHTML = ""; 

    if (produtos.length === 0) {
        tabela.innerHTML = `<tr><td colspan="4" class="text-center py-4">Nenhum produto cadastrado.</td></tr>`;
        return;
    }

    produtos.forEach((p, index) => {
        tabela.innerHTML += `
            <tr class="border-b border-gray-200 hover:bg-gray-100">
                <td class="py-3 px-6 text-left whitespace-nowrap">${p.nome}</td>
                <td class="py-3 px-6 text-left">R$ ${parseFloat(p.preco).toFixed(2)}</td>
                <td class="py-3 px-6 text-left">${p.categoria}</td>
                <td class="py-3 px-6 text-center">
                    <div class="flex item-center justify-center">
                        <button onclick="editarProduto(${index})" class="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-1 px-3 rounded-full text-xs mr-2 transition duration-300">Editar</button>
                        <button onclick="excluirProduto(${index})" class="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded-full text-xs transition duration-300">Excluir</button>
                    </div>
                </td>
            </tr>
        `;
    });
}

function excluirProduto(index) {
    let produtos = JSON.parse(localStorage.getItem("produtos"));
    if (confirm(`Tem certeza que deseja excluir o produto "${produtos[index].nome}"?`)) {
        produtos.splice(index, 1); 
        localStorage.setItem("produtos", JSON.stringify(produtos)); 
        carregarProdutos(); 
    }
}

function editarProduto(index) {
    let produtos = JSON.parse(localStorage.getItem("produtos"));
    const produto = produtos[index];
    const novoNome = prompt("Novo nome:", produto.nome);
    const novoPreco = prompt("Novo preço:", produto.preco);
    const novaCategoria = prompt("Nova categoria:", produto.categoria);

    if (novoNome !== null && novoPreco !== null && novaCategoria !== null) {
        produto.nome = novoNome;
        produto.preco = parseFloat(novoPreco);
        produto.categoria = novaCategoria;
        
        localStorage.setItem("produtos", JSON.stringify(produtos));
        carregarProdutos();
    }
}

window.onload = carregarProdutos;