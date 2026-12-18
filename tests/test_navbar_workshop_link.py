"""Guard the simplified navigation and preserve access to existing content."""
from pathlib import Path
from html.parser import HTMLParser

ROOT = Path(__file__).resolve().parents[1]

class PrimaryLinks(HTMLParser):
    """Read primary-navigation destinations from generated pages."""
    def __init__(self) -> None:
        """Initialize navigation collection."""
        super().__init__()
        self.primary = False
        self.links: list[str] = []
    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        """Collect links only within the two primary menus."""
        a = dict(attrs)
        if tag == 'nav':
            self.primary = a.get('aria-label', '').startswith('Primary')
        if tag == 'a' and self.primary:
            self.links.append(a['href'])
    def handle_endtag(self, tag: str) -> None:
        """End the current navigation scope."""
        if tag == 'nav':
            self.primary = False

def test_primary_navigation() -> None:
    """Desktop and mobile menus expose Approach immediately after Home."""
    expected = ['/', '/approach/', '/case-studies/', '/experiments/', '/problems-to-prototypes/', '/learning-map/']
    for route in ['', 'approach', 'case-studies', 'experiments', 'problems-to-prototypes', 'start-here', 'about']:
        parser = PrimaryLinks()
        parser.feed((ROOT / 'dist' / route / 'index.html').read_text())
        assert parser.links == expected * 2, (route, parser.links)
    assert (ROOT / 'dist/field-notes/index.html').is_file()
    pipeline = PrimaryLinks()
    pipeline.feed((ROOT / 'dist/capability-pipeline/index.html').read_text())
    assert pipeline.links == expected, pipeline.links

def test_menu_descriptions() -> None:
    """Descriptions belong to the menu; the original homepage hero stays uncluttered."""
    home = (ROOT / 'dist/index.html').read_text()
    for text in ['nav-tip-approach', 'nav-tip-case-studies', 'nav-tip-experiments', 'nav-tip-prototypes', 'nav-tip-learning-map']:
        assert text in home, text
    for text in ['Start here', 'Scroll for why', 'content-guide']:
        assert text not in home, text
    assert 'id="argument"' in home
    assert 'Motivation · Capability Matters' in home
    assert 'href="/start-here/"' not in home
    assert 'href="/agentic-le/"' not in home

if __name__ == '__main__':
    test_primary_navigation()
    test_menu_descriptions()
    print('navigation and menu descriptions OK')
