// Função para criar hash da senha (igual o PHP fazia)
async function gerarHash(texto) {
    const msgUint8 = new TextEncoder().encode(texto);
    const hashBuffer = await crypto.subtle.digest("SHA-256", msgUint8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

document.getElementById("formCadastro").addEventListener("submit", async (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
    const msg = document.getElementById("mensagem");

    // Validação
    if (!nome || !email || !senha) {
        msg.textContent = "Por favor, preencha todos os campos corretamente.";
        msg.style.color = "red";
        return;
    }

    // Hash da senha
    const senhaHash = await gerarHash(senha);

    // Simula salvar no "usuarios.txt" com localStorage
    let usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");

    usuarios.push({
        nome: nome,
        email: email,
        senha: senhaHash,
        criadoEm: new Date().toISOString()
    });

    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    // 🌟 Mensagem de sucesso
    msg.textContent = "Cadastro realizado com sucesso!";
    

    // 🌟 LIMPA TODOS OS CAMPOS
    document.getElementById("formCadastro").reset();
});



