"""Runner do importador.

Uso:
    python -m app.scripts.run_import                  # importa como draft
    python -m app.scripts.run_import --publicar       # importa e publica
    python -m app.scripts.run_import --dir caminho    # diretorio especifico
"""

from __future__ import annotations

import argparse
import asyncio
import sys
from pathlib import Path

from app.db.session import dispose_engine, get_session_factory
from app.ingest.json_files import SIMULADOS_DIR, importar_todos


def _parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        prog="run_import", description="Importa simulados JSON para o PostgreSQL"
    )
    parser.add_argument(
        "--dir",
        type=Path,
        default=SIMULADOS_DIR,
        help=f"diretorio com os JSONs (padrao: {SIMULADOS_DIR})",
    )
    parser.add_argument(
        "--publicar",
        action="store_true",
        help="marca os simulados como published em vez de draft",
    )
    return parser.parse_args(argv)


async def _run(diretorio: Path, publicar: bool) -> int:
    factory = get_session_factory()
    async with factory() as session:
        report = await importar_todos(session, diretorio=diretorio, publicar=publicar)

    await dispose_engine()

    print(f"importador: {diretorio}")
    print(report.resumo())
    if report.avisos:
        print("  avisos:")
        for aviso in report.avisos[:20]:
            print(f"    - {aviso}")
        if len(report.avisos) > 20:
            print(f"    ... e mais {len(report.avisos) - 20}")

    if report.ignorados and not (report.importados or report.atualizados):
        print("ERRO: nada foi importado", file=sys.stderr)
        return 1
    return 0


def main(argv: list[str] | None = None) -> int:
    args = _parse_args(argv)
    return asyncio.run(_run(args.dir, args.publicar))


if __name__ == "__main__":
    raise SystemExit(main())
