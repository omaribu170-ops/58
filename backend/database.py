from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# إنشاء ملف قاعدة البيانات SQLite
# SQLALCHEMY_DATABASE_URL = "sqlite:///./sql_app.db"
# في الحقيقة، نستخدم SQLite هنا لسهولة التسطيب
SQLALCHEMY_DATABASE_URL = "sqlite:///./app.db"

# إنشاء محرك قاعدة البيانات
# connect_args={"check_same_thread": False} ضروري لـ SQLite مع FastAPI
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)

# إنشاء جلسة العمل
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# الفئة الأساسية للنماذج (Models)
Base = declarative_base()

def get_db():
    """
    دالة مساعدة للحصول على جلسة قاعدة البيانات
    وإغلاقها تلقائيًا بعد الانتهاء.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
