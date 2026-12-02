(function($){'use strict';var isSearching=!1;function init(){$(document).on('submit','form:has(input[name="s"])',handleSubmit)}
function handleSubmit(e){if(isSearching){e.preventDefault();return}
var $form=$(this);var $input=$form.find('input[name="s"]');var term=$.trim($input.val());if(!term){return}
e.preventDefault();isSearching=!0;$form.find('button[type="submit"]').prop('disabled',!0);showOverlay();var fallbackUrl=$form.attr('action');if(fallbackUrl&&fallbackUrl.indexOf('/busca/')===-1){fallbackUrl=fallbackUrl.replace(/\/$/,'')+'/busca/'+encodeURIComponent(term)+'/'}else{fallbackUrl='/busca/'+encodeURIComponent(term)+'/'}
$.ajax({url:mtSearch.ajaxUrl,type:'POST',timeout:90000,data:{action:'mt_search_prefetch',term:term,},success:function(response){if(response.success&&response.data&&response.data.redirect){window.location.href=response.data.redirect}else{window.location.href=fallbackUrl}},error:function(){window.location.href=fallbackUrl},})}
function showOverlay(){if($('#mt-search-overlay').length){$('#mt-search-overlay').addClass('active');return}
var overlay='<div id="mt-search-overlay" class="mt-search-overlay active">'+'<div class="mt-search-overlay-content">'+'<div class="mt-search-spinner"></div>'+'<p class="mt-search-message">Buscando os melhores resultados...</p>'+'</div>'+'</div>';$('body').append(overlay)}
$(init)})(jQuery)