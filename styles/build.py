# Builds the three style pages: styles/<name>.html for the repo, and /home/user/preview-<name>/index.html for previews.
import os,sys
here=os.path.dirname(os.path.abspath(__file__))
core=open(os.path.join(here,'src/core.js')).read()
for name in ['studio','bright','calm']:
    src=os.path.join(here,'src',name+'.html')
    if not os.path.exists(src): continue
    html=open(src).read().replace('{{CORE}}',core)
    html=html.replace('{{B}}','{{P}}../brand/')
    open(os.path.join(here,name+'.html'),'w').write(html.replace('{{P}}','../portfolio/'))
    d=f'/home/user/preview-{name}';os.makedirs(d,exist_ok=True)
    open(os.path.join(d,'index.html'),'w').write(html.replace('{{P}}../brand/','brand/').replace('{{P}}','portfolio/').replace('<meta name="author" content="Yana Elmi">','<meta name="author" content="Yana Elmi">\n<meta name="claude:search" content="noindex">'))
    if name=='studio':  # Studio is the live homepage
        open(os.path.join(here,'..','index.html'),'w').write(html.replace('{{P}}../brand/','brand/').replace('{{P}}','portfolio/'))
    print('built',name)
