
from app.db.database import Base, engine, SessionLocal
from app.models import Role, User


def initialize_database():

    # Create only the registered Users and Roles tables
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()

    try:
        default_roles = [
            ("Administrator", "Full application access"),
            ("User", "Standard application access"),
        ]

        for name, description in default_roles:

            existing_role = (
                db.query(Role)
                .filter(Role.name == name)
                .first()
            )

            if existing_role is None:
                db.add(
                    Role(
                        name=name,
                        description=description,
                    )
                )

        db.commit()

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()
