// Bản cho website: ghi chú và thuật ngữ tự thêm lưu trong trình duyệt của từng người xem
(()=>{const K="so-tay-elt:",subs={},read=c=>{try{return JSON.parse(localStorage.getItem(K+c))||{}}catch{return {}}};
const snap=c=>{const d=read(c);return{docs:Object.keys(d).map(id=>({id,data:()=>d[id]})),metadata:{fromCache:false}}};
const write=(c,f)=>{const d=read(c);f(d);localStorage.setItem(K+c,JSON.stringify(d));(subs[c]||[]).forEach(g=>g(snap(c)))};
const db={collection:c=>({onSnapshot:g=>{(subs[c]??=[]).push(g);setTimeout(()=>g(snap(c)))}}),doc:p=>{const[c,id]=p.split("/");return{set:async o=>write(c,d=>{d[id]=o}),delete:async()=>write(c,d=>{delete d[id]})}}};
const downloads={save:async({filename,data})=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([data],{type:"text/csv;charset=utf-8"}));a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}};
window.claude={use:async n=>n==="db"?db:n==="downloads"?downloads:null}})();
