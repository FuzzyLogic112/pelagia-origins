window.oceanReady = (async function() {
  const bytes = await (await fetch('ocean.wasm')).arrayBuffer();
  const wasi = {fd_close:()=>8, fd_seek:()=>8, fd_write:()=>8};
  const {instance} = await WebAssembly.instantiate(bytes, {wasi_snapshot_preview1:wasi});
  const m=instance.exports;
  m._initialize();
  window.Pelagia = {
    request(world,op,a,b,c,d,base64) {
      if (base64) {
        const body=atob(base64);
        const dst=m.buffer(body.length);
        const mem=new Uint8Array(m.memory.buffer,dst,body.length);
        for(let i=0;i<body.length;i++) mem[i]=body.charCodeAt(i);
      }
      const ptr=m.request(world,op,a,b,c,d);
      return new Uint8Array(m.memory.buffer,ptr,m.length()).slice();
    }
  };
})();
