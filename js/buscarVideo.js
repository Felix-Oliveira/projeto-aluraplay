import { conectaApi } from './conectaApi.js'
import constroiCard from './mostrarVideos.js'


async function buscarVideo(evento) {
  evento.preventDefault()
  const lista = document.querySelector('.videos__container')

  const dadosDePesquisa = document.querySelector('[data-pesquisa]').value
  const busca = await conectaApi.buscaVideo(dadosDePesquisa)
  
  while(lista.firstChild){
    lista.removeChild(lista.firstChild)
  }
  busca.forEach(element => {
    lista.appendChild(constroiCard(element))
  });
}
const botaoDePesquisa = document.querySelector('[data-botao-pesquisa]')

botaoDePesquisa.addEventListener('click', evento => buscarVideo(evento))