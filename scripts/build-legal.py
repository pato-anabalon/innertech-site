"""Turns Innertech's legal documents (Word files in docs/, kept out of the repo) into the JSON the
legal pages are built from, in src/data/legal/. The text is kept word for word; only the structure is
read: numbered bold lines become sections and sub-headings, Word lists become lists.

Run with: npm run legal:build
"""

import json
import re
import zipfile
from xml.etree import ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'

DOCUMENTS = {
    'terms-of-use': 'docs/DOCUMENT 1 - Website Terms of Use .docx',
    'privacy': 'docs/DOCUMENT 2 - Privacy and Cookies Policy .docx',
    'terms-of-trade': 'docs/DOCUMENT 3 - Terms and Conditions of Trade .docx',
}

SECTION = re.compile(r'^(\d+)\.\s+(.+)$')
SUBSECTION = re.compile(r'^(\d+\.\d+)\s+(.+)$')
DATE = re.compile(r'^(Last updated|Effective date):\s*(.+)$', re.I)


def paragraphs(path):
    root = ET.fromstring(zipfile.ZipFile(path).read('word/document.xml'))

    for p in root.iter(W + 'p'):
        ppr = p.find(W + 'pPr')
        style = ''
        listed = False

        if ppr is not None:
            found = ppr.find(W + 'pStyle')
            style = found.get(W + 'val') if found is not None else ''
            listed = ppr.find(W + 'numPr') is not None

        parts = []
        bold = True
        has_text = False

        for run in p.iter(W + 'r'):
            text = ''
            for child in run:
                if child.tag == W + 't':
                    text += child.text or ''
                elif child.tag == W + 'br':
                    text += '\n'

            if text.strip():
                has_text = True
                rpr = run.find(W + 'rPr')
                b = rpr.find(W + 'b') if rpr is not None else None
                bold = bold and b is not None and b.get(W + 'val') not in ('0', 'false')

            parts.append(text)

        text = re.sub(r'[ \t ]+', ' ', ''.join(parts)).strip()

        if text:
            yield style, listed, bold and has_text, text


def build(path):
    document = {'title': '', 'updated': '', 'sections': []}
    section = None

    for style, listed, bold, text in paragraphs(path):
        date = DATE.match(text)

        if date and bold:
            document['updated'] = text
            continue

        heading = SECTION.match(text) if bold else None
        sub = SUBSECTION.match(text) if bold else None

        if heading and not sub:
            section = {'id': f'section-{heading.group(1)}', 'heading': text, 'blocks': []}
            document['sections'].append(section)
            continue

        if section is None:
            # Before the first section: the document's title lines.
            if not text.upper().startswith('DOCUMENT '):
                document['title'] = text
            continue

        blocks = section['blocks']

        if sub or (bold and style.startswith('Heading')):
            blocks.append({'type': 'heading', 'text': text})
        elif listed:
            if blocks and blocks[-1]['type'] == 'list':
                blocks[-1]['items'].append(text)
            else:
                blocks.append({'type': 'list', 'items': [text]})
        else:
            blocks.append({'type': 'text', 'text': text})

    return document


for slug, path in DOCUMENTS.items():
    with open(f'src/data/legal/{slug}.json', 'w', encoding='utf-8') as out:
        json.dump(build(path), out, ensure_ascii=False, indent=2)
        out.write('\n')
    print(f'Wrote src/data/legal/{slug}.json')
