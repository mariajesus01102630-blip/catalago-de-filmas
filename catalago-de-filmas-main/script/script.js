const filmes = [
    {
        titulo: "vingadores",
        imagem: "https://www.themoviedb.org/t/p/w1280/tCyp6aqOhqGxg6dU0OOIPhOAAne.jpg",
        descricao:"ultimato",
    },
    {
        titulo: "velozes e furiosos",
        imagem: "https://www.themoviedb.org/t/p/w1280/6TuEPZ3ItlBO8WmH8BmY2aGLhes.jpg",
        descricao:"1,2,3,4.5,6,7,8,9,10 ..."
    },
    {
        titulo: "coringa",
        imagem: "https://www.themoviedb.org/t/p/w1280/9RmVr8dPWicFyPZ5JCQK3NcBNB5.jpg",
        descricao: "joker"
    },
    {
        titulo: "era do gelo",
        imagem: "https://media.themoviedb.org/t/p/w300_and_h450_face/jhkLlbACjti51Pkh0tt0UaS7ij2.jpg",
        descricao: "Joao carlos esta no filme(sid)",
    },
    {
        titulo: "As branquelas",
        imagem: "https://www.themoviedb.org/t/p/w1280/aJZOcorpgloDLkPP6ED0t9sXjNu.jpg",
        descricao: "mulheres brancas",
    },
    {
        titulo: "Garfield",
        imagem: "https://www.themoviedb.org/t/p/w1280/sFkRpWVC9PDop5IGvcHF1ZeGqIQ.jpg",
        descricao: "Um gato muito preguiçoso",
    },
    {
        titulo: "alerta vermelho",
        imagem: "https://www.themoviedb.org/t/p/w1280/pe17f8VDfzbvbHSAKAlcORtBHmW.jpg",
        descricao: "aventura,suspense",
    },
    {
        titulo: "suits",
        imagem: "https://www.themoviedb.org/t/p/w1280/rwKeVKdyDgudmtiiymUBAUuT6UZ.jpg",
        descricao: "série"
    },
    {
        titulo: "Truque de mestre",
        imagem: "https://www.themoviedb.org/t/p/w1280/zZyC1mXEs13adcmU2NibCP0W5F6.jpg",
        descricao: "nem tudo é oq parece",
    },
    {
        titulo: "Gente grande",
        imagem: "https://www.themoviedb.org/t/p/w1280/ppU2xJnlKdW3F01AtC9wMuXRZCg.jpg",
        descricao: "comedia",
    },
    {
        titulo: "Minha mãe é uma peça",
        imagem: "https://www.themoviedb.org/t/p/w1280/zw77BFPGJ73Lig8GwRzYj1XHq53.jpg",
        descricao: "comedia",
    },
    {
        titulo: " arremessando alto",
        imagem: "https://www.themoviedb.org/t/p/w1280/25aPHMlZNP5F3fgxUo4XB7xUVz7.jpg",
        descricao: "motivação",
    }
]

const listaFilmes = document.getElementById("listaFilmes");
function mostrarFilmes(lista) {
    listaFilmes.innerHTML = ""
    lista.forEach(filme => {
        listaFilmes.innerHTML += `
            <div class="col-md-4">
                <div class="card card-filme h-100">
                    <img src="${filme.imagem}" class="card-img-top">
                    <div class="card-body">
                        <h3>${filme.titulo}</h3>
                        <p>${filme.descricao}</p>
                        <button class="btn btn-dark" onclick="verDetalhes('${filme.titulo}')">Ver detalhes</button>
                    </div>
                </div>
            </div>    
        `
    })
}

mostrarFilmes(filmes)
function verDetalhes(titulo){
    swal.fire({
        title: titulo,
        text: "mais informacões de filmes",
        icon: "info"
    }) 
}