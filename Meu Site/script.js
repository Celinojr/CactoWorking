// Rolagem suave até contato
function scrollContato() {
    document.getElementById("contato").scrollIntoView({
        behavior: "smooth"
    });
}

// Validação do formulário
const form = document.getElementById("formContato");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const mensagem = document.getElementById("mensagem").value;

    if(nome === "" || email === "" || mensagem === "") {
        alert("Preencha todos os campos!");
        return;
    }

    alert("Mensagem enviada com sucesso!");
    form.reset();
});