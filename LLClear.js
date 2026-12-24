// Run manually with argument CLEAR. Do not save as an automatic rule.
(function(){
  "use strict";
  var K="LLBody.v3.7c49d3";
  try{
    if(typeof $argument!=="string" || $argument.trim()!=="CLEAR"){
      console.log("未清除。确认要清除时请在参数栏填写 CLEAR，表达式留空，直接点运行脚本。");return;
    }
    [K,K+".status"].forEach(function(k){
      if($persistentStore.write("-",k)===false||$persistentStore.read(k)!=="-")throw Error();
    });
    console.log("已覆盖保存的正文和状态。请另行清除运行日志。");
  }catch(ignore){console.log("未能确认清除，请检查存储权限。");}
  finally{$done({});}
})();
