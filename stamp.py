"""Run before publishing: python3 stamp.py
Adds a short fingerprint to every link to our own .js files, so a browser never
mixes a new page with an old file it had saved."""
import hashlib,re,pathlib
here=pathlib.Path(__file__).parent
mark=lambda n:hashlib.sha1((here/n).read_bytes()).hexdigest()[:8]
own=sorted(p.name for p in here.glob('*.js'))
# loans.js loads firebase.js, so it is stamped before its own mark is taken
for page in ['loans.js',*sorted(p.name for p in here.glob('*.html'))]:
    f=here/page;s=old=f.read_text(encoding='utf-8')
    for n in own:
        if n!=page:s=re.sub(r"(['\"])(\./)?"+re.escape(n)+r"(\?v=\w+)?\1",lambda m:f"{m[1]}{m[2] or ''}{n}?v={mark(n)}{m[1]}",s)
    if s!=old:f.write_text(s,encoding='utf-8');print('stamped',page)
