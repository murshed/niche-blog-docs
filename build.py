import json,re,os
S={f:(c,w) for f,c,w in json.load(open('shots.json'))}
t=open('template.html').read()
def fig(m):
    k=m.group(1); c,w=S[k]
    return (f'<figure><img src="screenshots/{k}.png" alt="{c}" loading="lazy" '
            f'onerror="this.replaceWith(Object.assign(document.createElement(\'div\'),{{className:\'ph\',innerHTML:\'<b>{c}</b>Screenshot to add: <code>screenshots/{k}.png</code>\'}}))">'
            f'<figcaption>{c}</figcaption></figure>')
out=re.sub(r'\{\{shot:([^}]+)\}\}',fig,t)
used=set(re.findall(r'\{\{shot:([^}]+)\}\}',t))
assert used==set(S),(set(S)-used,used-set(S))
open('index.html','w').write(out)
print(len(out))
