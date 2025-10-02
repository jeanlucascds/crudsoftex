const form = document.getElementById('form-produto');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const preco = document.getElementById('preco').value;
    const categoria = document.getElementById('categoria').value;
    const origem = document.getElementById('origem').value;
    const lote = document.getElementById('lote').value;
    const validade = document.getElementById('validade').value;
    let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

    produtos.push({
        id: Date.now(), 
        nome,
        preco,
        categoria,
        origem,
        lote,
        validade
    });

    localStorage.setItem("produtos", JSON.stringify(produtos));
    alert("Produto Cadastrado com Sucesso!");
    form.reset();
    window.location.href = "lista.html";
});