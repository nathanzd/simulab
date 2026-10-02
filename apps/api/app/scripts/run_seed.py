"""Runner do seed.

Uso:
    python -m app.scripts.run_seed

Idempotente. Saida resumida para o log do deploy mostrar o que foi criado.
"""

from __future__ import annotations

import asyncio
import sys

from sqlalchemy import func, select

from app.db.session import dispose_engine, get_session_factory
from app.models import Certifier, Exam, ExamArea, ExamFamily, ExamTask
from app.scripts.seed import seed_taxonomia


async def main() -> int:
    factory = get_session_factory()
    async with factory() as session:
        await seed_taxonomia(session)

        # Confere o resultado no proprio banco, em vez de confiar no seed.
        counts = {
            "certifiers": await _count(session, Certifier),
            "exam_families": await _count(session, ExamFamily),
            "exams": await _count(session, Exam),
            "exam_areas": await _count(session, ExamArea),
            "exam_tasks": await _count(session, ExamTask),
        }

    await dispose_engine()

    print("taxonomia AWS semeada:")
    for table, count in counts.items():
        print(f"  {table:14s} {count}")

    if counts["exams"] < 2:
        print("ERRO: esperava ao menos 2 provas", file=sys.stderr)
        return 1
    if counts["exam_areas"] < 10:
        print("ERRO: esperava ao menos 10 areas", file=sys.stderr)
        return 1
    return 0


async def _count(session, model) -> int:
    return await session.scalar(select(func.count()).select_from(model))


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main()))
