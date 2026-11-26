"""Comprueba rutas, anclas, imágenes y recursos; opcionalmente su respuesta HTTP."""
import argparse
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from urllib.request import urlopen

root = Path(__file__).resolve().parent.parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--base-url', help='URL de prueba de la carpeta publicada, terminada en /')
args = parser.parse_args()
errors, refs, anchors, ids = [], set(), set(), set()

class Page(HTMLParser):
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            if a['id'] in ids:
                errors.append('ID duplicado: ' + a['id'])
            ids.add(a['id'])
        for key in ('src', 'href'):
            value = a.get(key, '')
            if value.startswith('#'):
                anchors.add(unquote(value[1:]))
            elif value and not urlsplit(value).scheme:
                refs.add(urlsplit(value).path)
        for key in ('srcset', 'imagesrcset'):
            for entry in a.get(key, '').split(','):
                if entry.strip():
                    refs.add(entry.strip().split()[0])
        if tag == 'img' and any(key not in a for key in ('alt', 'width', 'height')):
            errors.append('Imagen sin alt o dimensiones: ' + a.get('src', '?'))
        if tag == 'a' and a.get('target') == '_blank' and 'noopener' not in a.get('rel', ''):
            errors.append('Enlace externo sin noopener')
        if tag == 'a' and 'wa.me' in a.get('href', '') and urlsplit(a['href']).path != '/18099018776':
            errors.append('Número de WhatsApp inesperado')

Page().feed((root / 'index.html').read_text(encoding='utf-8'))
for css in root.glob('*.css'):
    refs.update(re.findall(r'url\([\'\"]?([^\)\'\"]+)', css.read_text(encoding='utf-8')))
for anchor in anchors - ids:
    errors.append('Ancla inexistente: ' + anchor)
for ref in sorted(refs):
    path = root / ref
    if ref.startswith('/') or not path.is_file():
        errors.append('Recurso local inválido: ' + ref)
        continue
    if args.base_url:
        with urlopen(urljoin(args.base_url, ref), timeout=10) as response:
            if response.status != 200:
                errors.append('HTTP incorrecto: ' + ref)
if not (root / '.nojekyll').is_file():
    errors.append('Falta .nojekyll')
if errors:
    raise SystemExit('\n'.join(errors))
print(f'Correcto: index.html en la raíz, {len(refs)} recursos y {len(anchors)} anclas válidos.')
