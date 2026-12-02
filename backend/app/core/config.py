
from pathlib import Path

# Backend directory
BACKEND_DIR = Path(__file__).resolve().parents[2]

# Project database directory
DATABASE_DIR = BACKEND_DIR / "data"

# Create database directory automatically
DATABASE_DIR.mkdir(parents=True, exist_ok=True)

# SQLite database file
DATABASE_PATH = DATABASE_DIR / "orange_database.db"

# SQLAlchemy connection URL
DATABASE_URL = f"sqlite:///{DATABASE_PATH.as_posix()}"
