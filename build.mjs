import {readFileSync as read,readdirSync,writeFileSync} from 'node:fs';
import {marked} from 'marked';
// Only publish reviewed, trusted Markdown. Drafts live outside feed/.
const formatDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
});
marked.use({renderer: {
  link(token) {
    if (!/^https?:\/\//i.test(token.href)) return false;
    return marked.Renderer.prototype.link.call(this, token)
      .replace('<a ', '<a target="_blank" rel="noopener noreferrer" ');
  }
}});
const cards=[],ids=new Set();
for(const file of readdirSync('feed').filter(f=>/^\d+\.md$/.test(f)).sort().reverse()){
  for(const entry of read('feed/'+file,'utf8').split(/^# /m).slice(1)){
    const [title,metadata,...lines]=entry.trim().split(/\r?\n/);
    const [,tag,date] = metadata?.match(/^(\w+)\s*·\s*(\d{4}-\d{2}-\d{2})$/) || [];
    const published = new Date(date);
    if (!date || !Number.isFinite(+published) || published.toISOString().slice(0,10) !== date)
      throw Error(file + ' — expected Topic · YYYY-MM-DD under ' + title);
    const id=title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    if(!id||ids.has(id))throw Error('Check title or category: '+title);
    ids.add(id);
    const body=marked.parse(lines.join('\n').trim());
    const art=body.match(/^<p><img [^>]+><\/p>/)?.[0]||'';
    cards.push(`<article id="${id}" data-tag="${tag}">${art}<small>${tag} · <time datetime="${date}">${formatDate.format(published)}</time></small><h2><a href="#${id}">${marked.parseInline(title)}</a></h2>${body.slice(art.length)}</article>`);
  }
}
writeFileSync('index.html',read('template.html','utf8').replace('<!--cards-->',()=>cards.join('\n')));
