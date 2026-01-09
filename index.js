// classe para representar um herói
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque;
        switch (this.tipo) {
            case 'mago':
                ataque = 'usou magia';
                break;
            case 'guerreiro':
                ataque = 'usou espada';
                break;
            case 'monge':
                ataque = 'usou artes marciais';
                break;
            case 'ninja':
                ataque = 'usou shuriken';
                break;
            default:
                ataque = 'usou ataque desconhecido';
        }
        console.log('O herói ${this.tipo} atacou usando ${ataque}!');
    }
}
    // Exemplos de uso:
    const heroi1 = new Heroi('Godolf', 3000, 'mago');
    heroi1.atacar(); // O herói mago atacou usando usou magia!

    const heroi2 = new Heroi('Zord', 150, 'guerreiro');
    heroi2.atacar(); // O herói guerreiro atacou usando usou espada!

    const heroi3 = new Heroi('Senshi', 200, 'monge');
    heroi3.atacar(); // O herói monge atacou usando usou artes marciais!

    const heroi4 = new Heroi('Kenshi', 250, 'ninja');
    heroi4.atacar(); // O herói ninja atacou usando usou shuriken!




