import pathlib, re

base = pathlib.Path(r'c:/Informacion David/Desarrollo/salon_keidy')
html = (base / 'index.html').read_text(encoding='utf-8')
css  = (base / 'styles.css').read_text(encoding='utf-8')
js   = (base / 'script.js').read_text(encoding='utf-8')

# Embed CSS
html = re.sub(r'<link[^>]*href="styles\.css"[^>]*>', lambda m: '<style>\n' + css + '\n</style>', html)
print('CSS embedded')

# Embed JS — use lambda to avoid regex backslash interpretation of JS content
html = re.sub(r'<script[^>]*src="script\.js"[^>]*></script>', lambda m: '<script>\n' + js + '\n</script>', html)
print('JS embedded')

(base / 'index_standalone.html').write_text(html, encoding='utf-8')
print('Done - size:', len(html), 'bytes')
