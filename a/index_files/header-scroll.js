(function(){'use strict';var TOLERANCIA=10;var SOMBRA=60;var CLASSE='mt-header-oculto';function init(){var header=document.querySelector('header.padrao');if(!header)return;var body=document.body;var oculto=!1;var fundoDoBloco=0;var ultimoY=window.scrollY||window.pageYOffset||0;var referencia=ultimoY;var subindo=!1;var agendado=!1;function medir(){if(oculto)return;var fundo=header.getBoundingClientRect().bottom;var partes=header.querySelectorAll(':scope > *, .mt-hellobar');for(var i=0;i<partes.length;i++){var r=partes[i].getBoundingClientRect();if(r.height>0&&r.bottom>fundo)fundo=r.bottom}
if(fundo<=0)fundo=header.offsetHeight;fundoDoBloco=Math.ceil(fundo);body.style.setProperty('--mt-header-hide','-'+(fundoDoBloco+SOMBRA)+'px')}
function travado(){var ativo=document.activeElement;return body.classList.contains('menu-mobile-active')||(!!ativo&&header.contains(ativo)&&/^(INPUT|TEXTAREA|SELECT)$/.test(ativo.tagName))}
function mostrar(){if(!oculto)return;oculto=!1;body.classList.remove(CLASSE)}
function esconder(){if(oculto)return;medir();oculto=!0;body.classList.add(CLASSE)}
function atualizar(){agendado=!1;var y=window.scrollY||window.pageYOffset||0;if(y>ultimoY){if(subindo){subindo=!1;referencia=ultimoY}}else if(y<ultimoY){if(!subindo){subindo=!0;referencia=ultimoY}}
ultimoY=y;if(!oculto)medir();if(travado()||y<=fundoDoBloco){mostrar();return}
if(!subindo&&y-referencia>=TOLERANCIA){esconder()}else if(subindo&&referencia-y>=TOLERANCIA){mostrar()}}
function agendar(){if(agendado)return;agendado=!0;window.requestAnimationFrame(atualizar)}
medir();window.addEventListener('scroll',agendar,{passive:!0});window.addEventListener('resize',function(){if(!oculto)medir();});header.addEventListener('focusin',mostrar)}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init)}else{init()}})()