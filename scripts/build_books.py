"""Create the mobile editions of the three published student books."""
import os
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import subprocess
import tempfile

import fitz
from PIL import Image

PAGE_BUDGET = 512 * 1024

SOURCES = [
    ('18md3uRRSQEQj6OQELYqv0wkVx2g9VOuf',232),
    ('1RcsYi_wmxe4FjJfsE7GxJHLef7u_YQdY',234),
    ('1flPTnO-T6lXO-mbx0OFN0zytPoxXCRWi',235),
]

def build(level, file_id, count, tmp):
    source = tmp / f'{level}.pdf'
    if not source.exists():
        subprocess.run(['curl','-fLsS','--retry','3','--max-time','360',
                        f'https://drive.usercontent.google.com/download?id={file_id}&export=download&confirm=t',
                        '-o',str(source)], check=True)
    output = Path('static/books') / str(level)
    output.mkdir(parents=True, exist_ok=True)
    with fitz.open(source) as book:
        if book.page_count != count:
            raise ValueError(f'Unexpected page count for Top Goal {level}')
        for index, page in enumerate(book):
            pix = page.get_pixmap(matrix=fitz.Matrix(1.9,1.9), colorspace=fitz.csRGB, alpha=False)
            image = Image.frombytes('RGB', (pix.width,pix.height), pix.samples)
            target = output / f'{index+1}.webp'
            image.save(target, quality=78, method=3)
            if target.stat().st_size > PAGE_BUDGET:
                image.save(target, quality=66, method=4)
    # Keep text and page geometry intact while resampling print-resolution artwork.
    temporary = output/'student.tmp.pdf'
    subprocess.run(['gs','-q','-dSAFER','-dBATCH','-dNOPAUSE','-sDEVICE=pdfwrite',
                    '-dPDFSETTINGS=/ebook','-dCompatibilityLevel=1.6',
                    '-dColorImageResolution=120','-dGrayImageResolution=120',
                    f'-sOutputFile={temporary}',str(source)], check=True)
    if temporary.stat().st_size >= source.stat().st_size:
        raise ValueError(f'PDF compression failed for Top Goal {level}')
    temporary.replace(output/'student.pdf')
    with fitz.open(output/'student.pdf') as lite:
        assert len(lite)==count and lite[55].get_text().strip()
    print(level,count,source.stat().st_size,(output/'student.pdf').stat().st_size,flush=True)

def verify(level, count):
    output = Path('static/books') / str(level)
    with fitz.open(output/'student.pdf') as pdf:
        if len(pdf) != count or not pdf[55].get_text().strip():
            raise ValueError(f'Incomplete PDF for Top Goal {level}')
    for index in range(1, count+1):
        target = output/f'{index}.webp'
        if target.stat().st_size > PAGE_BUDGET:
            raise ValueError(f'Page {index} exceeds the mobile transfer budget')
        with Image.open(target) as page:
            page.load()
            if page.width < 1000:
                raise ValueError(f'Low resolution at page {index}')


def prepare(args):
    level, (file_id, count), source_dir, verify_only = args
    if not verify_only:
        build(level, file_id, count, source_dir)
    verify(level, count)


if __name__ == '__main__':
    with tempfile.TemporaryDirectory() as tmp:
        source_dir = Path(os.environ.get('BOOK_SOURCE_DIR', tmp))
        jobs = [(level, source, source_dir, '--verify' in sys.argv)
                for level, source in enumerate(SOURCES, 1)]
        with ProcessPoolExecutor(max_workers=2) as pool:
            list(pool.map(prepare, jobs))
