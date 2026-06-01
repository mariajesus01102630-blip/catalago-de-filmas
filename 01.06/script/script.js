const filmes = [
    {
        titulo: "vingadores",
        Imagem: "https://media.themoviedb.org/t/p/w94_and_h141_face/9fRX8UKlIW7Lb9GqNsJVakWWFCi.jpg",
        descricao:"ultimato",
    },
    {
        titulo: "velozes",
        imagem: "https://media.themoviedb.org/t/p/w94_and_h141_face/6TuEPZ3ItlBO8WmH8BmY2aGLhes.jpg",
        descricao:"1,2,3,4.5,6,7,8,9,10 ..."
    },
    {
        titulo: "coringa",
        imagem: "https://media.themoviedb.org/t/p/w94_and_h141_face/9RmVr8dPWicFyPZ5JCQK3NcBNB5.jpg",
        descricao: "joker"
    },
    {
        titulo: "era do gelo",
        imagem: "https://media.themoviedb.org/t/p/w300_and_h450_face/jhkLlbACjti51Pkh0tt0UaS7ij2.jpg",
        descricao: "Joao carlos esta no filme(sid)",
    },
    {
        titulo: "alvin e os esquilos",
        imagem: "https://media.themoviedb.org/t/p/w94_and_h141_face/9L9Cgl6VUlHrnjcJCBj0S338Kuo.jpg",
        descricao: "meus amigos são as esquiletes",
    },
    {
        titulo: "quarteto fantastico",
        imagem: "https://media.themoviedb.org/t/p/w300_and_h450_face/8F2vIxWycANHW763lnx2hJVtjDC.jpg",
        descricao: "pessoas com poderes",
    },
]

const listadeFilmes = document.getElementById("listadeFilmes");
function mostrarFilmes(lista){
    listadeFilmes.innerHTML = ""
    lista.forEach(filme => {
        listadeFilmes.innerHTML += `
            <div class="col-md-4">
                <div class="card card-filme h-100">
                    <img src="${filme.imagem}"clss="card-img-top">
                        <div class="card-body">
                         <h3>${filme.titulo}</h3>
                         <p>${filme.descricao}</p>
                        <button class="btn btn-dark"onclik=verDetalhes</button>
                        </div>
                </div>
            </div> 
        `
    })
}
