"""Render the paper crane edition from the existing verified physician content. Python 3, no packages."""
from pathlib import Path
import argparse

HERE = Path(__file__).resolve().parent
BASE = HERE.parent
source = (BASE / "index.html").read_text(encoding="utf-8")

def part(start, stop):
    """Delimit shared HTML fragments by their existing semantic landmarks. Fail on drift."""
    if source.count(start) != 1:
        raise ValueError(f"Expected one {start!r} in index.html. Check the motion edition template.")
    i = source.index(start)
    return source[i:source.index(stop, i + len(start))].rstrip()

def render():
    head = source[:source.index("<style>")].replace("｜骨科・手外科</title>", "｜骨科・手外科 · 紙鶴版</title>")
    header = part('<a class="skip-link"', '<main id="main">')
    crane = part('<svg class="crane"', '第三版</a>')
    home_link = part('<a class="edition-link"', '<a class="header-cta"')
    header = header.replace(home_link, '<a class="edition-link" href="index.html" aria-label="回到原版官網"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6-6 6 6 6M3 12h18"/></svg>原版</a>')
    header = header.replace('<span class="brand-mark" aria-hidden="true">T.</span>', crane)
    header = header.replace("門診資訊", "門診掛號").replace("關於醫師", "認識醫師")
    header = header.replace('href="#clinics">門診掛號 <span', 'href="#clinics" aria-label="門診掛號"><span class="long-label">門診</span>掛號 <span')
    tail = source[source.index('<dialog id="viewer"'):]
    tail = tail.replace('<span class="brand-mark" aria-hidden="true">T.</span>', crane)
    tail = tail.replace('</script>', (HERE/'motion.js').read_text(encoding='utf-8')+'\n</script>')
    blocks = {
        'head': head.strip(), 'header': header, 'footer': tail.strip(),
        'base': part('* { box-sizing:border-box;', '.wrap { max-width:'),
        'shared': part('/* The complete square artwork', '@media (max-width:900px) {\n .nav .nav-clinics'),
        'css': (HERE/'motion.css').read_text(encoding='utf-8').strip(),
        'teaser': part('<a class="lecture-link"', '<div class="hero-bottom">'),
        'portrait': part('<figure class="hero-portrait">', '</section>'),
        'intro': part('<p>戴廷翰醫師畢業', '<p class="signature"'),
        'profile': part('<p class="signature"','</div>').split('</p>',1)[1],
        'timeline': part('<div class="timeline">', '</div></div></section>'),
        'credentials': part('<div class="credentials"', '</div>\n<section class="section" id="about"'),
        'specialties': part('<div class="specialties">', '</div></section>'),
        'research': part('<div class="research-group" aria-labelledby="reviews-title"', '</div></section>'),
        'lecture': part('<article class="lecture"', '<div class="insights-grid">'),
        'stories': part('<div class="insights-grid">','</div></section>'),
        'clinics': part('<div class="clinic-grid">','</div></section>'),
    }
    html = (HERE/'motion.html.in').read_text(encoding='utf-8')
    for key, value in blocks.items():
        html = html.replace('{{'+key+'}}', value)
    if '{{' in html or html.count('data-pmid=')!=source.count('data-pmid=') or html.count('data-news-id=')!=source.count('data-news-id='):
        raise ValueError('Shared data missing from rendered page')
    return html

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true',help='fail if motion.html is stale')
    target = BASE/'motion.html'
    page = render()
    if parser.parse_args().check:
        if not target.exists() or target.read_text(encoding='utf-8') != page:
            raise SystemExit('Run python3 design/render.py to refresh motion.html.')
    else:
        target.write_text(page,encoding='utf-8')
