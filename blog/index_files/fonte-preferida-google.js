(function(){'use strict';var ATRASO_MS=500;var SELETOR_BOTOES='.mt-fpg-box, .mt-fpg-modal__botao, [data-mt-fpg-google]';var PUBLISHER_URL='https://news.google.com/swg/js/v1/publisher.js';var PUBLISHER_ID='mt-fpg-google-publisher-js';var MARGEM_VIEWPORT='600px 0px';var googleApi=null;(self.PREFERRED_SOURCE=self.PREFERRED_SOURCE||[]).push(function(preferredSource){try{preferredSource.init({theme:'light'});googleApi=preferredSource}catch(erro){googleApi=null}});function carregarBiblioteca(){if(document.getElementById(PUBLISHER_ID)){return}
var tag=document.createElement('script');tag.id=PUBLISHER_ID;tag.async=!0;tag.src=PUBLISHER_URL;tag.setAttribute('preferred-sources-control','manual');(document.head||document.documentElement).appendChild(tag)}
if(String(window.location.hash).indexOf('__WA_RES__')!==-1){carregarBiblioteca()}
function observarBotoes(){var botoes=document.querySelectorAll(SELETOR_BOTOES);if(!botoes.length||document.getElementById(PUBLISHER_ID)){return}
if(typeof window.IntersectionObserver!=='function'){return}
var observador=new IntersectionObserver(function(entradas){for(var i=0;i<entradas.length;i++){if(entradas[i].isIntersecting){observador.disconnect();carregarBiblioteca();return}}},{rootMargin:MARGEM_VIEWPORT});for(var i=0;i<botoes.length;i++){observador.observe(botoes[i])}}
function aoChegarPerto(evento){var alvo=evento.target;if(alvo&&typeof alvo.closest==='function'&&alvo.closest(SELETOR_BOTOES)){carregarBiblioteca()}}
function init(){observarBotoes();document.addEventListener('pointerover',aoChegarPerto,{passive:!0});document.addEventListener('focusin',aoChegarPerto);document.addEventListener('touchstart',aoChegarPerto,{passive:!0});var modal=document.getElementById('mt-fpg-modal');var focoAnterior=null;function abrir(){if(!modal||modal.classList.contains('is-open')){return}
focoAnterior=document.activeElement;carregarBiblioteca();modal.hidden=!1;modal.classList.add('is-open');document.body.classList.add('mt-fpg-sem-scroll');var fecharBtn=modal.querySelector('.mt-fpg-modal__fechar');if(fecharBtn){fecharBtn.focus()}}
function fechar(){if(!modal||!modal.classList.contains('is-open')){return}
modal.classList.remove('is-open');modal.hidden=!0;document.body.classList.remove('mt-fpg-sem-scroll');if(focoAnterior&&typeof focoAnterior.focus==='function'){focoAnterior.focus()}
focoAnterior=null}
function acionarGoogle(evento,botao){var destino=botao.href||botao.getAttribute('data-mt-fpg-google');if(!googleApi){carregarBiblioteca();if(!botao.href&&destino){window.open(destino,'_blank','noopener')}
return}
evento.preventDefault();fechar();try{googleApi.addPreferredSource()}catch(erro){window.open(destino,'_blank','noopener')}}
document.addEventListener('click',function(evento){var alvo=evento.target;if(!alvo||typeof alvo.closest!=='function'){return}
var botao=alvo.closest(SELETOR_BOTOES);if(botao){acionarGoogle(evento,botao);return}
if(alvo.closest('[data-mt-fpg-fechar]')){fechar();return}
if(alvo.closest('#mt-avaliacao .vote .yes')){window.setTimeout(abrir,ATRASO_MS)}});document.addEventListener('keydown',function(evento){if(evento.key==='Escape'||evento.key==='Esc'){fechar()}})}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init)}else{init()}})()