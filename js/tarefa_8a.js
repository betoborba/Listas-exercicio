const frm = document.querySelector("form") //Obtém os elementos da página
const resp = document.querySelector("pre") 
const resp2 = document.querySelector("#outResp2")

const atletas = [] // Vetor global Lista de Atletas 

frm.addEventListener("submit", (e) => {  //"Escuta" o evento subimit
    e.preventDefault() // Evita o envio do form

    const nome = frm.inNome.value  // Obtem os valores do campos do formulário
    const idade = Number(frm.inIdade.value) // Obtém a idade do Atleta
    
    const categoria = categorizarAluno(idade) //chama a função



    // Salva como objeto no vetor
    atletas.push({ nome, idade, categoria }) // Adiciona os dados ao vetor
    
    frm.inNome.value = ""
    frm.inNome.focus() // Posiciona o cursor no campo nome do formulário

    frm.btListar.dispatchEvent(new Event("click")) // Dispara o clique em botão listar
 
})

// Lista de atletas e verificar se o vetor está vazio
frm.btListar.addEventListener("click", () => {
    if (atletas.length == 0) {
        alert("Não há alunos na lista!")
        return
    }

    let lista = "" // String para concatenar os atletas

    for (const atleta of atletas) {
    lista += `${atleta.nome} - ${atleta.categoria}\n`
    } 

    resp.innerText = lista // Exibe as informações da lista 
    resp2.innerText = `Total de atletas: ${atletas.length} ` // Vai trazer a quantidade de vetor

})  

const categorizarAluno = (idade) => {
    if (idade == 0) {
        alert("Vazio - Insira a idade para continuar")
        return
    } else if (idade > 18) {
        return "Adulto"
    } else if (idade >= 13) {
        return "Juvenil"
    } else {
        return "Infantil"
    }
}







    

