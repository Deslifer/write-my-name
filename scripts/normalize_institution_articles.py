#!/usr/bin/env python3
"""
Приводит файлы src/data/institutionArticles/*.js к тому же формату полей,
что уже используется в src/data/people/*.js (он гибче):

    title      -> name
    subtitle   -> role
    sections   -> blocks
    (добавляется toc: true, т.к. у страниц учреждений оглавление
     показывалось всегда, и после переименования sections->blocks
     компонент больше не выставляет его по умолчанию сам)

Меняются только ВЕРХНЕУРОВНЕВЫЕ поля (отступ ровно 2 пробела) — заголовки
и подписи ВНУТРИ секций (title у каждой секции, byline, source и т.д.)
не трогаются, так как они на другом уровне вложенности (6 пробелов) и
означают другое (заголовок конкретной секции, а не название всей статьи).

Запуск:
    python3 scripts/normalize_institution_articles.py            # применить
    python3 scripts/normalize_institution_articles.py --dry-run  # только показать, что изменится
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TARGET_DIR = ROOT / 'src' / 'data' / 'institutionArticles'

# Регулярки только для двухпробельного (верхнеуровневого) отступа —
# специально anchored, чтобы не задеть одноимённые поля внутри секций.
RENAME_RULES = [
    (re.compile(r"^  title: ", re.MULTILINE), "  name: "),
    (re.compile(r"^  subtitle: ", re.MULTILINE), "  role: "),
    (re.compile(r"^  sections: \[", re.MULTILINE), "  blocks: ["),
]


def normalize(text: str) -> str:
    changed = text
    for pattern, replacement in RENAME_RULES:
        changed = pattern.sub(replacement, changed)

    # Добавляем toc: true сразу после строки с breadcrumbs-массивом,
    # если его там ещё нет (проверяем именно верхнеуровневый toc:).
    if not re.search(r"^  toc: ", changed, re.MULTILINE):
        # вставляем перед строкой "  blocks: [" (была "  sections: [")
        changed = re.sub(
            r"^(  blocks: \[)",
            "  toc: true,\n\\1",
            changed,
            count=1,
            flags=re.MULTILINE,
        )
    return changed


def main():
    dry_run = '--dry-run' in sys.argv
    files = sorted(TARGET_DIR.glob('*.js'))
    if not files:
        print(f"Не нашёл .js файлов в {TARGET_DIR}")
        return

    for path in files:
        original = path.read_text(encoding='utf-8')
        updated = normalize(original)

        if original == updated:
            print(f"[без изменений] {path.name}")
            continue

        if dry_run:
            print(f"[будет изменён] {path.name}")
        else:
            path.write_text(updated, encoding='utf-8')
            print(f"[изменён]        {path.name}")


if __name__ == '__main__':
    main()
