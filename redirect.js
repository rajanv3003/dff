(async function(){
  var m=document.getElementById('m');
  // keep the part after /dff (e.g. /dff/my-plan -> <app>/my-plan); /dff/team -> team sign-in
  var path=location.pathname.replace(/^\/dff/,'').replace(/\/index\.html$/,'');
  if(/^\/team\/?$/.test(path)) path='/login?team=1'; else if(path==='/'||path==='') path='/'; 
  for(var i=0;i<5;i++){
    try{
      var r=await fetch('/dff/backend.json?t='+Date.now(),{cache:'no-store'});
      var j=await r.json();
      if(j&&j.url){ location.replace(j.url.replace(/\/$/,'')+path+(path.indexOf('?')<0?location.search:'')+location.hash); return; }
    }catch(e){}
    await new Promise(function(s){setTimeout(s,2000)});
  }
  m.textContent='Diabetes Fit is restarting. Please try again in a minute.';
})();
