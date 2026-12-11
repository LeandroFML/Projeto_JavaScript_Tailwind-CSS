// // // getElementById()
// // let card = document.getElementById("card-produto");
// // console.log("getElementById:", card);

// // // getElementsByClassName()
// // let itensClasse = document.getElementsByClassName("item");
// // console.log("getElementsByClassName:", itensClasse);

// // // getElementsByTagName()
// // let paragrafos = document.getElementsByTagName("p");
// // console.log("getElementsByTagName:", paragrafos);

// // // querySelector()
// // let titulo = document.querySelector(".titulo");
// // console.log("querySelector:", titulo);

// // // querySelectorAll()
// // let listaItens = document.querySelectorAll(".item");
// // console.log("querySelectorAll:", listaItens);


// // // exibindo conteúdo dos itens
// // listaItens.forEach(item => {
// //     console.log("Característica:", item.textContent);
// // });

// // className -> alterar as classes do card e do preço
// let card = document.getElementById('card-produto');
// card.className = 'bg-white p-6 rounded border-2 border-blue-500';
// let preco = document.querySelector('.preco')
// preco.className ='text-blue-900 font-bold mb-4 text-xl';

// //textContent alterar o texto do título
// let titulo = document.querySelector('.titulo');
// titulo.textContent = 'Notebook Gamer';

// // cria um novo elemento
// let novoItem = document.createElement('li');
// novoItem.className = 'item';
// novoItem.textContent = 'Placa de vídeo: RTX 4060';

// // adiciona na lista
// // let lista = document.querySelector('ul')
// // lista.append(novoItem);

// // //remove() - remove o item sistema operacional
// // let listaItens = document.querySelectorAll('li');
// // listaItens[3].remove();

// // // recuperando os elementos no código HTML
// // let botao = document.querySelector('#btnAdicionar');
// // let input = document.querySelector('#novaEspecificacao');
// // let lista = document.querySelector('#lista');

// recuperando os elementos no código HTML
let botao = document.querySelector('#btnAdicionar');
let input = document.querySelector('#novaEspecificacao');
let lista = document.querySelector('#lista');

//adicionando o listener para o evento click e chamando a função
botao.addEventListener('click', () => {

    //recuperando o valor do formulário
    let valor = input.value;

    //verificando se o valor não está vazio
    if (valor !== '') {

        // criando um novo elemento li
        let novoItem = document.createElement('li');

        //adicionando o valor digitado ao elemento criado
        novoItem.textContent = valor;

        //adicionado a classe item
        novoItem.className = 'item';

        //inserindo o novo elemento na lista
        lista.appendChild(novoItem);

        //limpando o campo do formulário
        input.value = '';
    }
});