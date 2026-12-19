import {readFileSync as read,readdirSync,writeFileSync} from 'node:fs';
import {marked} from 'marked';
// Only publish reviewed, trusted Markdown. Drafts live outside feed/.
const cards=[],ids=new Set();
for(const file of readdirSync('feed').filter(f=>/^\d+\.md$/.test(f)).sort().reverse()){
  for(const entry of read('feed/'+file,'utf8').split(/^# /m).slice(1)){
    const [title,tag,...lines]=entry.trim().split(/\r?\n/);
    const id=title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    if(!id||ids.has(id)||!/^\w+$/.test(tag))throw Error('Check title or category: '+title);
    ids.add(id);
    const body=marked.parse(lines.join('\n').trim());
    const art=body.match(/^<p><img [^>]+><\/p>/)?.[0]||'';
    cards.push(`<article id="${id}" data-tag="${tag}">${art}<small>${tag}</small><h2><a href="#${id}">${marked.parseInline(title)}</a></h2>${body.slice(art.length)}</article>`);
  }
}
writeFileSync('index.html',read('template.html','utf8').replace('<!--cards-->',()=>cards.join('\n')));
