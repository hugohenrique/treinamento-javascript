const usuario = {
  nome: 'Maria', 
  exibir() {
    setTimeout(function () {
      console.log('Função tradicional: ', this);
    }, 1000);
    setTimeout(() => {
      console.log('Arrow function: ', this);
    }, 1000);
  }
};

usuario.exibir();
