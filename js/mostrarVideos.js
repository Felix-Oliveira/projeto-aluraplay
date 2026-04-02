import {conectaApi} from './conectaApi.js'

const lista = document.querySelector('.videos__container')

export default function constroiCard(element){
  const video = document.createElement('li')
  video.className = 'videos__item'
  video.innerHTML = `
    <iframe width="100%" height="72%" src="${element.url}"
        title="${element.titulo}" frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
    </iframe>
    <div class="descricao-video">
      <img src="${element.imagem}" alt="logo canal alura">
      <h3>${element.titulo}</h3>
      <p>${element.descricao}</p>
    </div>
  `
  return video
}

async function listaVideo() {
  const listaApi = await conectaApi.listaVideos()
  listaApi.forEach(element => {
    lista.appendChild(constroiCard(element))
  });
}

listaVideo()