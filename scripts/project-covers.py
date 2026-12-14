import hashlib
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
OUTPUT = PUBLIC / 'projects/covers'
MANIFEST = ROOT / 'src/data/project-covers.json'
PANEL = (1392, 783)
LIME = '#d8ff7c'
INK = '#0d191b'
LABELS = {
    'clube-dos-achados': ('Clube dos Achados', 'SISTEMA WEB   /   LINKS DE AFILIADOS'),
    'logoipsum-crm': ('Sistema CRM', 'SISTEMA WEB   /   GESTÃO COMERCIAL'),
    'anxis-copilot': ('ANXIS Copilot', 'INTELIGÊNCIA ARTIFICIAL   /   CRM'),
    'mirele-fabro': ('Mirele Fabro', 'LANDING PAGE   /   PSICOLOGIA INFANTIL'),
    'felipe-bezerril': ('Felipe Bezerril', 'LANDING PAGE   /   DIREITO DE FAMÍLIA'),
    'erika-vieira': ('Erika Vieira', 'LANDING PAGE   /   DERMATOLOGIA'),
    'neves-padua': ('Neves Pádua Advocacia', 'SITE INSTITUCIONAL   /   ADVOCACIA'),
    'drex-games': ('Drex Games', 'E-COMMERCE   /   JOGOS PARA PC'),
    'games-drex': ('GamesDrex', 'E-COMMERCE   /   JOGOS DIGITAIS'),
    'felipe-torres-black': ('Felipe Torres Black', 'LANDING PAGE   /   PÁGINA DE VENDAS'),
    'riosmed': ('RiosMed Saúde', 'SITE INSTITUCIONAL   /   SAÚDE'),
    'slouver-games': ('Slouver Games', 'E-COMMERCE   /   RECARGAS DIGITAIS'),
    'sweet-beauty': ('Sweet Beauty', 'E-COMMERCE   /   COSMÉTICOS'),
    'decopisos': ('Decopisos Revestimentos', 'E-COMMERCE   /   PISOS E ACABAMENTOS'),
    'visalens': ('Visalens', 'E-COMMERCE   /   LENTES DE CONTATO'),
    'jacare-home-center': ('Jacaré Home Center', 'E-COMMERCE   /   CONSTRUÇÃO E REFORMA'),
}


def font(size, style=1):
    return ImageFont.truetype('/System/Library/Fonts/HelveticaNeue.ttc', size, index=style)


def background():
    rows, cols = np.ogrid[:1100, :1600]
    glow = np.exp(-((cols - 1450) ** 2 + (rows - 540) ** 2) / 460000)
    pixels = np.array([13, 25, 27]) + glow[:, :, None] * np.array([50, 72, 38])
    canvas = Image.fromarray(pixels.astype('uint8'))
    draw = ImageDraw.Draw(canvas)
    for col in range(945, 1600, 29):
        for row in range(0, 310, 29):
            draw.ellipse((col, row, col + 2, row + 2), fill='#50674a')
    mask = Image.new('L', PANEL)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, 1391, 782), 26, fill=255)
    shadow = Image.new('L', canvas.size)
    shadow.paste(mask, (104, 307))
    canvas.paste((3, 10, 13), (0, 0, *canvas.size), shadow.filter(ImageFilter.GaussianBlur(28)).point(lambda level: level * .42))
    return canvas, mask


def icon(category):
    mark = Image.new('RGBA', (192, 192))
    draw = ImageDraw.Draw(mark)
    if category == 'sistemas':
        for box in [(12, 24, 84, 108), (102, 24, 180, 72), (12, 126, 84, 171), (102, 90, 180, 171)]:
            draw.rounded_rectangle(box, 12, fill=LIME)
    elif category == 'chatbots':
        for center_x, center_y, radius in [(78, 106, 76), (147, 39, 36), (160, 150, 22)]:
            draw.polygon([(center_x + offset_x * radius, center_y + offset_y * radius) for offset_x, offset_y in [(0,-1),(.29,-.29),(1,0),(.29,.29),(0,1),(-.29,.29),(-1,0),(-.29,-.29)]], fill=LIME)
    elif category == 'ecommerce':
        draw.rounded_rectangle((30, 54, 162, 177), 18, fill=LIME)
        draw.arc((63, 14, 129, 101), 180, 360, fill=LIME, width=13)
        draw.arc((62, 46, 130, 111), 0, 180, fill=INK, width=11)
    elif category == 'institucional':
        draw.ellipse((17, 17, 175, 175), outline=LIME, width=13)
        draw.ellipse((57, 18, 135, 174), outline=LIME, width=11)
        draw.line((25, 96, 167, 96), fill=LIME, width=11)
    else:
        draw.rounded_rectangle((12, 26, 180, 166), 22, fill=LIME)
        draw.rounded_rectangle((26, 68, 166, 152), 9, fill=INK)
        for center in (37, 57, 77):
            draw.ellipse((center - 5, 42, center + 5, 52), fill=INK)
    return mark.resize((64, 64), Image.Resampling.LANCZOS)


def crm_panel(screen):
    if screen.size != (1600, 1000):
        raise ValueError('Confira as máscaras da nova captura do CRM antes de exportar.')
    panel = screen.crop((0, 0, 1600, 900))
    draw = ImageDraw.Draw(panel)
    draw.rectangle((0, 0, 210, 54), fill=panel.getpixel((200, 5)))
    draw.text((19, 12), 'CRM', font=font(24), fill='white')
    draw.rectangle((263, 75, 690, 142), fill=panel.getpixel((680, 86)))
    draw.text((272, 86), 'Visão geral', font=font(22), fill='#111827')
    draw.text((272, 116), 'Conversas, prospecção e projetos em andamento', font=font(14, 0), fill='#627489')
    draw.rectangle((1454, 3, 1552, 50), fill=panel.getpixel((1456, 5)))
    draw.text((1474, 17), 'Equipe', font=font(15, 10), fill='white')
    for top, length in [(454, 122), (509, 94), (565, 108), (621, 92)]:
        draw.rectangle((287, top, 476, top + 18), fill='white')
        draw.rounded_rectangle((293, top + 4, 293 + length, top + 12), 4, fill='#abb4bf')
        box = (283, top, 456, top + 18)
        panel.paste(panel.crop(box).filter(ImageFilter.GaussianBlur(3)), box)
    return panel


def copilot_panel(screen):
    if screen.size != (1078, 1436):
        raise ValueError('Confira os recortes do Copilot antes de exportar.')
    panel = Image.new('RGB', PANEL, '#101010')
    draw = ImageDraw.Draw(panel)
    for col in range(2, 1392, 48):
        draw.line((col, 0, col, 550), fill='#151515')
    for row in range(3, 550, 48):
        draw.line((0, row, 1392, row), fill='#151515')
    panel.paste(screen.crop((0, 0, 482, 123)), (0, 0))
    panel.paste(screen.crop((482, 0, 770, 123)).resize((602, 123)), (482, 0))
    panel.paste(screen.crop((770, 0, 1078, 123)), (1084, 0))
    panel.paste(screen.crop((663, 201, 1059, 336)), (977, 151))
    panel.paste(screen.crop((22, 358, 93, 425)), (23, 287))
    draw.rounded_rectangle((103, 292, 1082, 591), 32, fill='#1b1b1b', outline='#292929', width=2)
    draw.text((137, 323), 'Sou o Copilot do CRM ANXIS, seu assistente interno de consulta.', font=font(28, 0), fill='#eeeeee')
    draw.text((137, 386), 'Posso consultar, resumir, comparar e analisar informações sobre:', font=font(27, 0), fill='#dddddd')
    for index, line in enumerate(['Projetos, tarefas e quadro Kanban', 'Leads comerciais, prospecção e campanhas', 'Conversas e mensagens do WhatsApp']):
        draw.text((137, 437 + index * 43), '•  ' + line, font=font(27, 0), fill='#dddddd')
    draw.line((0, 643, 1392, 643), fill='#282828', width=2)
    composer = Image.open(PUBLIC / 'projects/anxis-copilot-01.webp').convert('RGB')
    panel.paste(composer.crop((0, 1321, 779, 1436)), (0, 663))
    panel.paste(composer.crop((779, 1321, 827, 1436)).resize((362, 115)), (779, 663))
    panel.paste(composer.crop((827, 1321, 1078, 1436)), (1141, 663))
    return panel


def project_panel(project_id, screen):
    if project_id == 'clube-dos-achados':
        return ImageOps.fit(screen, PANEL, Image.Resampling.LANCZOS, centering=(.5, .40))
    if project_id == 'logoipsum-crm':
        return crm_panel(screen)
    if project_id == 'anxis-copilot':
        return copilot_panel(screen)
    if project_id == 'sweet-beauty':
        panel = Image.new('RGB', (1200, 675), 'white')
        panel.paste(screen.crop((0, 0, 1200, 61)))
        panel.paste(screen.crop((0, 294, 1200, 380)), (0, 61))
        panel.paste(screen.crop((0, 946, 1200, 1435)), (0, 186))
        return panel
    if project_id == 'erika-vieira':
        return screen.crop((0, 949, 1200, 1624))
    if project_id == 'games-drex':
        return screen.crop((0, 899, 1200, 1574))
    if project_id == 'jacare-home-center':
        return screen.crop((0, 0, 1144, 644))
    return ImageOps.fit(screen, PANEL, Image.Resampling.LANCZOS, centering=(.5, 0))


def generate():
    projects = json.loads(subprocess.check_output(['node', '-p', "JSON.stringify(require('./src/data/portfolio.ts').projectsData)"], cwd=ROOT))
    selected = set(sys.argv[1:])
    unknown = selected.difference(project['id'] for project in projects)
    if unknown:
        raise SystemExit(f'Projetos não encontrados: {unknown}')
    manifest = json.loads(MANIFEST.read_text()) if selected and MANIFEST.exists() else {}
    OUTPUT.mkdir(parents=True, exist_ok=True)
    base, mask = background()
    for project in projects:
        project_id = project['id']
        if project_id == 'assistente-comercial-whatsapp' or (selected and project_id not in selected):
            continue
        original = PUBLIC / (project.get('fullPageImage') or project['image']).lstrip('/')
        screen = Image.open(original).convert('RGB')
        panel = project_panel(project_id, screen).resize(PANEL, Image.Resampling.LANCZOS)
        canvas = base.copy()
        draw = ImageDraw.Draw(canvas)
        title, label = LABELS.get(project_id, (project['title'], project['category'].upper().replace(' & ', '   /   ')))
        mark = icon(next((category for category in project['categories'] if category != 'parcerias'), ''))
        canvas.paste(mark, (98, 66), mark)
        for text, left, top, size, style, color in [(label, 177, 74, 30, 10, LIME), (title, 99, 141, 104, 1, '#f4f8f6')]:
            while font(size, style).getlength(text) > 1496 - left:
                size -= 1
                if size < (20 if style == 10 else 64):
                    raise ValueError(f'Encurte o texto da capa: {text}')
            draw.text((left, top), text, font=font(size, style), fill=color)
        canvas.paste(panel, (104, 293), mask)
        digest = hashlib.sha256()
        for suffix, size, quality in [('', (1600, 1100), 92), ('-sm', (880, 605), 88)]:
            target = OUTPUT / f'{project_id}{suffix}.webp'
            canvas.resize(size, Image.Resampling.LANCZOS).save(target, 'WEBP', quality=quality, method=6)
            digest.update(target.read_bytes())
        duplicate = any((PUBLIC / src.lstrip('/')).read_bytes() == original.read_bytes() for src in project.get('gallery', []) if src.startswith('/projects/'))
        manifest[project_id] = {'version': digest.hexdigest()[:12], 'includeOriginal': not duplicate}
        print(f'OK {project_id}')
    MANIFEST.write_text(json.dumps(manifest, indent=2) + '\n')


if __name__ == '__main__':
    generate()
