// Shadowrocket: one exact endpoint. Local last body only. No HTTP, clipboard or external URLs.
(function(){
  "use strict";
  var K="LLBody.v3.7c49d3", limit=1048576;
  function notice(s){try{$notification.post("轻哩 · 本机检查","",s);}catch(ignore){}}
  function b64(v){
    var chars="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",s="",a,b,c;
    for(var i=0;i<v.length;i+=3){
      a=v[i];b=v[i+1]||0;c=v[i+2]||0;
      s+=chars[a>>2]+chars[(a&3)*16+(b>>4)]+(i+1<v.length?chars[(b&15)*4+(c>>6)]:"=")+(i+2<v.length?chars[c&63]:"=");
    }return s;
  }
  function put(key,s){
    if($persistentStore.write(s,key)===false || $persistentStore.read(key)!==s)throw Error();
  }
  try{
    if(typeof $request==="undefined"||!$request||!/^https:\/\/czryz\.ink(?::443)?\/lilite\/api\/release\.php(?:\?|$)/i.test($request.url||""))return;
    var r=$request,b=r.body,v,s="",kind="",n=0,t=new Date().toISOString();
    var method=/^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)$/.test(r.method)?r.method:"?";
    var declared="";
    Object.keys(r.headers||{}).forEach(function(k){
      if(k.toLowerCase()==="content-length" && /^\d{1,12}$/.test(String(r.headers[k])))declared=String(r.headers[k]);
    });
    var meta=t+" "+method+(declared!==""?" Content-Length="+declared:"");
    if(b==null)kind="没有取到正文";
    else if(typeof b==="string"){
      n=b.length;
      if(n>limit)kind="文本过大，未保存";
      else if(!n)kind="空字符串";
      else {s=b;kind="text";}
    }else{
      if(typeof ArrayBuffer!=="undefined" && b instanceof ArrayBuffer)v=new Uint8Array(b);
      else if(typeof ArrayBuffer!=="undefined" && ArrayBuffer.isView && ArrayBuffer.isView(b))v=new Uint8Array(b.buffer,b.byteOffset,b.byteLength);
      else if(Array.isArray(b)&&b.length<=limit&&b.every(function(x){return typeof x==="number"&&x>=0&&x<=255&&x%1===0;}))v=b;
      if(!v)kind="无法识别的格式";
      else if(v.length>limit)kind="二进制过大，未保存";
      else if(!v.length)kind="空字节串";
      else {n=v.length;s=b64(v);kind="base64";}
    }
    var msg=meta+" · "+kind;
    if(s){
      put(K,JSON.stringify({time:meta,format:kind,n:n,data:s}));
      msg+=" · "+n+(kind==="text"?" UTF-16 单元":" 字节")+"，已保存";
    }else msg+="，未覆盖旧记录";
    put(K+".status",msg);
    notice(msg);
  }catch(ignore){notice("本地存储或读取失败，请勿据此判断内容为空。");}
  finally{$done({});}
})();
