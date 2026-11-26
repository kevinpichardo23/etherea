"""Configura los metadatos estáticos cuando se conoce la URL final de Pages."""
import argparse
import html
import re
from pathlib import Path
from urllib.parse import urlsplit

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('url', help='URL pública completa, incluyendo el nombre del repositorio si corresponde')
args = parser.parse_args()
parts = urlsplit(args.url)
if parts.scheme != 'https' or not parts.hostname or parts.username or parts.password or parts.query or parts.fragment:
    parser.error('Usa una URL https pública, sin usuario, contraseña, parámetros ni fragmento.')
url = args.url.rstrip('/') + '/'
root = Path(__file__).resolve().parent.parent
page = root / 'index.html'
text = page.read_text(encoding='utf-8')
text = re.sub(r'  <link rel="canonical"[^>]*>\n?', '', text)
text = re.sub(r'  <meta property="og:url"[^>]*>\n?', '', text)
text = re.sub(r'  <meta name="twitter:image"[^>]*>\n?', '', text)
safe_url = html.escape(url, quote=True)
image = html.escape(url + 'assets/social.jpg', quote=True)
metadata = f'  <link rel="canonical" href="{safe_url}">\n  <meta property="og:url" content="{safe_url}">\n  <meta name="twitter:image" content="{image}">\n'
text = text.replace('  <meta property="og:type"', metadata + '  <meta property="og:type"')
text = re.sub(r'(<meta property="og:image" content=")[^"]*(">)', lambda match: match[1] + image + match[2], text)
page.write_text(text, encoding='utf-8')
(root / 'sitemap.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{safe_url}</loc></url></urlset>\n', encoding='utf-8')
print(f'Metadatos y sitemap configurados para {url}')
