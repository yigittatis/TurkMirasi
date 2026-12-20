const fs=require('fs'), dirs=['','tarih','mitoloji','kultur','destanlar','sinema','sozluk','halk-muzigi','kitaplar','tarihciler']
const pages=dirs.flatMap(d=>fs.readdirSync(d||'.').filter(f=>f.endsWith('.html')).map(f=>d?d+'/'+f:f))
module.exports={pages,dirs}
if(require.main===module){
const a=pages.map(p=>fs.readFileSync(p,'utf8'))
for(let re of [/<title>(.*?)<\/title>/,/<meta name="description" content="(.*?)"/,/canonical/,/og:image/,/ld\+json/,/noindex/,/<h1\b/,/turkmirasi\.com\.tr/,/twitter:card/]){
let m=a.map(h=>h.match(re)),v=m.filter(Boolean).map(x=>x[1]);console.log(re,v.length,new Set(v).size,pages.filter((p,i)=>!m[i]).slice(0,2))}
console.log(a.length,a.flatMap(h=>h.match(/https?:\/\/[^/ "]+turkmirasi[^/ "]+/g)||[]).slice(0,3))
}
