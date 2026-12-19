var t=self,e=null;t.addEventListener("message",s=>{e!==null&&clearInterval(e),e=s.data>0?setInterval(()=>t.postMessage(0),s.data):null});
