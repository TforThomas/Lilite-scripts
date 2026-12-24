// Manual only. Never add this reader to a network rule. Edit PAGE for long output.
(function(){
  "use strict";
  var K="LLBody.v3.7c49d3", PAGE=1, MODE="text", pageSize=3000;
  function log(s){console.log(s);}
  function decode(s){
    var abc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",acc=0,bits=0,out="";
    for(var i=0;i<s.length&&s[i]!=="=";i++){
      var v=abc.indexOf(s[i]);if(v<0)throw Error();
      acc=(acc<<6)|v;bits+=6;
      if(bits>=8){bits-=8;out+="%"+("0"+((acc>>bits)&255).toString(16)).slice(-2);acc&=(1<<bits)-1;}
    }return decodeURIComponent(out);
  }
  try{
    if(typeof $request!=="undefined"&&$request&&$request.url){log("只允许手动运行查看。");return;}
    var last=$persistentStore.read(K+".status"),raw=$persistentStore.read(K);
    log("最近一次触发（UTC） "+(last||"未见记录"));
    if(!raw||raw==="-"){log("没有已保存的非空正文。");return;}
    var x=JSON.parse(raw),s=x.data,fmt=x.format;
    if(fmt==="base64"&&MODE!=="base64"){
      try{var decoded=decode(s);if(!/[\x00-\x08\x0B\x0C\x0E-\x1F]/.test(decoded)){s=decoded;fmt="UTF-8";}}catch(ignore){}
    }
    var total=Math.max(1,Math.ceil(s.length/pageSize));
    log("最近一次非空正文（UTC） "+x.time+" | "+fmt+" | 页 "+PAGE+"/"+total);
    if(PAGE<1||PAGE>total){log("请检查 PAGE。");return;}
    var first=(PAGE-1)*pageSize,end=Math.min(PAGE*pageSize,s.length);
    for(var i=first;i<end;i+=500)log(s.slice(i,Math.min(i+500,end)));
    log(total>PAGE?"下一页请把 PAGE 改为 "+(PAGE+1):"正文结束");
  }catch(ignore){log("读取失败。请检查本地脚本存储权限。");}
  finally{$done({});}
})();
