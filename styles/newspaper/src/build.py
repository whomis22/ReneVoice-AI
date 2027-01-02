"""Builds the single-file newspaper draft: python3 styles/newspaper/src/build.py"""
import base64,json,pathlib,re
S=pathlib.Path(__file__).parent;B=S.parents[2]/"brand";r=lambda n:(S/n).read_text();b=lambda p:base64.b64encode(p.read_bytes()).decode()
def svg(n,vb=None):
    s=(B/n).read_text();s=re.sub(r"<title>.*?</title>","",s);s=re.sub(r'fill="#[0-9a-fA-F]+"','fill="currentColor"',s);return s.replace("<svg ",'<svg class="wm" ',1)
WM,LOGO=svg("renevoice-wordmark-dark.svg"),svg("renevoice-logo-dark.svg")
F=[("Instrument Serif","400","normal","instrument-serif-latin-400-normal"),("Newsreader Variable","200 800","normal","newsreader-latin-wght-normal"),("Newsreader Variable","200 800","italic","newsreader-latin-wght-italic"),("Hanken Grotesk Variable","100 900","normal","hanken-grotesk-latin-wght-normal")]
faces="".join(f'@font-face{{font-family:"{f}";font-weight:{w};font-style:{s};font-display:block;src:url(data:font/woff2;base64,{b(S/"fonts"/(n+".woff2"))}) format("woff2")}}\n' for f,w,s,n in F)
A='fill="none" stroke="currentColor" preserveAspectRatio="none" aria-hidden="true"'
wave=f'<svg viewBox="0 0 200 10" {A}><path d="M0 6'+"".join(f"q5 {-8 if i%2 else 8} 10 0" for i in range(20))+'"/></svg>'
line=f'<svg viewBox="0 0 200 10" {A}><path d="M1 6C40 2 70 8 110 4S180 5 199 3"/></svg>'
body=r("body.html").replace("{{wordmark}}",WM).replace("{{logo}}",LOGO).replace("{{wave}}",wave).replace("{{line}}",line)
img={n:"data:image/jpeg;base64,"+b(S/f"{n}.jpg") for n in("salon","barber","cafe")}
js=f"const WM={json.dumps(WM)},IMG={json.dumps(img)};\n"+"\n".join(r(n) for n in("data.js","halftone.js","press.js","main.js"))
icon=b(B/"renevoice-icon-32.png")
out=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>ReneVoice AI · Websites for local businesses (newspaper draft)</title><meta name="description" content="ReneVoice AI, founded by Yana Elmi, designs and builds fast websites for local businesses. One fixed price of $399, live in 7 days.">
<link rel="icon" href="data:image/png;base64,{icon}">
<style>{faces}{r("style.css")}</style></head><body>
{body}
<script>{r("lenis.min.js").split("//# sourceMappingURL")[0]}</script>
<script>{js}</script>
</body></html>'''
(S.parent/"index.html").write_text(out);print(len(out)//1024,"KB")
