(function(){'use strict';var page=window.fqPage;if(!page||!page.manifest)return;function normalize(u){return String(u).replace(/\/+$/,'')}
var currentUrl=normalize(location.origin+location.pathname);function matches(quiz){if(quiz.site_wide)return!0;if(quiz.exact_urls&&quiz.exact_urls.length){for(var i=0;i<quiz.exact_urls.length;i++){if(normalize(quiz.exact_urls[i])===currentUrl)return!0}}
if(page.is_single&&quiz.categories&&quiz.categories.length&&page.post_categories&&page.post_categories.length){for(var j=0;j<quiz.categories.length;j++){if(page.post_categories.indexOf(quiz.categories[j])!==-1)return!0}}
return!1}
function toolRuleFor(quiz){var rule=quiz.tool_rule;if(!rule||!page.tool_type||!rule.types||rule.types.indexOf(page.tool_type)===-1){return null}
var mode=(rule.mode==='click'||rule.mode==='load')?rule.mode:'delay';var delay=parseInt(rule.delay,10);return{mode:mode,delay:mode==='delay'?(delay>0?delay:35):0}}
function pageAjax(ajax){var url=page.ajax;if(!url){try{var path=new URL(page.manifest,location.href).pathname;var i=path.indexOf('/wp-content/');if(i!==-1)url=path.slice(0,i)+'/wp-admin/admin-ajax.php'}catch(e){}}
return url?Object.assign({},ajax,{url:url}):ajax}
function inject(quiz,rule){var result=quiz.payload.result;if(rule){result=Object.assign({},result,{open_mode:rule.mode,open_delay:rule.delay,open_by_default:rule.mode==='load'})}
window.wpData={quiz_questions:quiz.payload.questions,result:result,ajax:pageAjax(quiz.payload.ajax)};if(document.getElementById('oportunidade-simular')){var st=document.createElement('style');st.textContent='.quiz-toggle-btn,.quiz-card{bottom:65px!important}';document.head.appendChild(st)}
if(page.css){var link=document.createElement('link');link.rel='stylesheet';link.href=page.css;document.head.appendChild(link)}
if(page.js){var sc=document.createElement('script');sc.src=page.js;document.body.appendChild(sc)}}
var bucket=Math.floor(Date.now()/60000);fetch(page.manifest+'?v='+bucket,{credentials:'omit'}).then(function(r){return r.ok?r.json():null}).then(function(data){if(!data||!data.quizzes)return;for(var i=0;i<data.quizzes.length;i++){if(matches(data.quizzes[i])){inject(data.quizzes[i],toolRuleFor(data.quizzes[i]));return}}}).catch(function(){})})()