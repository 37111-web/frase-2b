'frases famosas da cultura pop'
let frases - {
    "Luke eu sou seu pai! - Star Wars",
    "Não sei, só sei que foi assim. - O auto da compadecida",
    "Eu voltarei - O exterminador do futuro",
    "Vingadores, Avante. - Vingadores Ultimato",
    "Dobby não tem mestre, Dobby é um elfo livre. - Harry Potter",
    "Eu sou a velocidade - The Flash",
    "Eu vou ser o rei dos piratas - One Piece",
    "Um ninja deve ver através da decepção Kakashi (Naruto)",
    "Nada na vida pode ser obtido sem uma espécie de sacrificio - Full Metal Alquimist"
}

let cliques = 0; //contador de frases geradass

function gerarFrases(){
    //sorteia um numero entre 0 e a quantidade de frases
    let indice = Math.floor(Math.random() * frases.length);

    let fraseEscolhida = frases[indice]; //pega a frase sorteada 

    cliques = cliques+1; //aumenta 1 no contador a cada clique

    document.getElementById("frase").innerText = fraseEscolhida;

    document.getElementById("contador").innerText = "Frases geradas: "+cliques;
}