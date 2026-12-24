// Run manually in Shadowrocket. Leave the URL pattern empty and do not save a rule.
// Set the script argument to READ, READ-2, ... or BASE64, BASE64-2, ...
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
    // A manual HTTP test may supply a synthetic $request. Never inspect its URL or body.
    var arg=typeof $argument==="string"?$argument.trim().toUpperCase():"";
    var opt=/^(READ|BASE64)(?:-([1-9][0-9]{0,5}))?$/.exec(arg);
    if(!opt){log("未读取。请在参数栏填写 READ，表达式留空，直接点运行脚本。");return;}
    PAGE=Number(opt[2]||1);
    if(opt[1]==="BASE64")MODE="base64";
    var last=$persistentStore.read(K+".status"),raw=$persistentStore.read(K);
    log("最近一次触发（UTC） "+(last&&last!=="-"?last:"未见记录"));
    if(!raw||raw==="-"){log("没有已保存的非空正文。");return;}
    var x=JSON.parse(raw),s=x.data,fmt=x.format;
    if(fmt==="base64"&&MODE!=="base64"){
      try{var decoded=decode(s);if(!/[\x00-\x08\x0B\x0C\x0E-\x1F]/.test(decoded)){s=decoded;fmt="UTF-8";}}catch(ignore){}
    }
    var total=Math.max(1,Math.ceil(s.length/pageSize));
    log("最近一次非空正文（UTC） "+x.time+" | "+fmt+" | 页 "+PAGE+"/"+total);
    if(PAGE<1||PAGE>total){log("页码超出范围，请检查参数。");return;}
    var first=(PAGE-1)*pageSize,end=Math.min(PAGE*pageSize,s.length);
    function boundary(i){return i>0 && i<s.length && /[\uDC00-\uDFFF]/.test(s.charAt(i)) && /[\uD800-\uDBFF]/.test(s.charAt(i-1)) ? i-1 : i;}
    for(var i=first;i<end;i+=500)log(s.slice(boundary(i),boundary(Math.min(i+500,end))));
    log(total>PAGE?"下一页请把参数改为 "+opt[1]+"-"+(PAGE+1):"正文结束");
  }catch(ignore){log("读取失败。请检查本地脚本存储权限。");}
  finally{$done({});}
})();
