(function(){
  "use strict";
  var K="LLBody.v3.7c49d3";
  try{
    if(typeof $request!=="undefined" && $request && $request.url)return;
    [K,K+".status"].forEach(function(k){
      if($persistentStore.write("-",k)===false||$persistentStore.read(k)!=="-")throw Error();
    });
    console.log("已覆盖保存的正文和状态。请另行清除运行日志。");
  }catch(ignore){console.log("未能确认清除，请检查存储权限。");}
  finally{$done({});}
})();
