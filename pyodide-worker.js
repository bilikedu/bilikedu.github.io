importScripts("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js");
let py;
onmessage=async(e)=>{const{code,stdin}=e.data;
try{if(!py)py=await loadPyodide();const L=stdin.split("\n");let i=0;
py.setStdin({stdin:()=>i<L.length?L[i++]:undefined});
py.setStdout({batched:s=>postMessage({t:"out",s})});py.setStderr({batched:s=>postMessage({t:"out",s})});
await py.runPythonAsync(code);}catch(err){postMessage({t:"err",s:String(err.message)});}
postMessage({t:"done"});};
