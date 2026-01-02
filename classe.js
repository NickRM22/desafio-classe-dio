class DadosDoHeroi {
  constructor(nome, idade, tipo) {
    this.nome = nome
    this.idade = idade
    this.tipo = tipo
  }

  atacar() {
    let ataque

    if (this.tipo === "mago") {
      ataque = "magia"
    } else if (this.tipo === "guerreiro") {
      ataque = "espada"
    } else if (this.tipo === "monge") {
      ataque = "artes marciais"
    } else if (this.tipo === "ninja") {
      ataque = "shuriken"
    }

    console.log(`do tipo ${this.tipo} atacou usando ${ataque}`)
  }
}

let heroi = new DadosDoHeroi("Nick", 20, "ninja")

console.log(`o heroi de nome ${heroi.nome} com idade de ${heroi.idade}`)
heroi.atacar()


