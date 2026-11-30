(function(){
var K="bamblie_dash_link",link="";
try{link=localStorage.getItem(K)||"";}catch(e){}
var m=/^(https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec)\?dash=([A-Za-z0-9]+)$/.exec(link);
if(!m){location.replace("index.html");window.BAMBLIE={BASE:"",KEY:""};return;}
var BASE=m[1],KEY=m[2];
function call(fn,args){return fetch(BASE,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({fn:fn,args:args}),redirect:"follow"}).then(function(r){return r.json();});}
function runner(ok,fail){return new Proxy({},{get:function(t,name){
 if(name==="withSuccessHandler"){return function(f){return runner(f,fail);};}
 if(name==="withFailureHandler"){return function(f){return runner(ok,f);};}
 return function(){var args=[].slice.call(arguments);
  call(name,args).then(function(r){if(ok){ok(r);}},function(e){if(fail){fail(e);}});};}});}
window.google={script:{run:runner(null,null)}};
window.BAMBLIE={BASE:BASE,KEY:KEY};
})();
