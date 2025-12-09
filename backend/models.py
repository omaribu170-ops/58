from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Boolean, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

# ==========================================
# نموذج الطاولات (Tables)
# ==========================================
class Table(Base):
    __tablename__ = "tables"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True) # اسم الترابيزة
    image_url = Column(String) # صورة الترابيزة
    capacity = Column(Integer) # عدد الافراد
    price_per_hour = Column(Float) # سعر الساعة للفرد

    # علاقة مع الجلسات
    sessions = relationship("Session", back_populates="table")


# ==========================================
# نموذج الأعضاء (Members)
# ==========================================
class Member(Base):
    __tablename__ = "members"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    phone = Column(String, unique=True, index=True)
    email = Column(String, nullable=True)
    gender = Column(String, nullable=True)
    password_hash = Column(String, nullable=True) # للتطبيق
    
    # المحفظة والرصيد
    wallet_balance = Column(Float, default=0.0)
    
    # إحصائيات
    total_hours_spent = Column(Float, default=0.0)
    total_money_spent = Column(Float, default=0.0)
    
    # Entertainment Hub Stats
    game_nights_attended = Column(Integer, default=0)
    game_nights_won = Column(Integer, default=0)

    # Affiliate
    affiliate_code = Column(String, unique=True, nullable=True)
    affiliate_earnings = Column(Float, default=0.0)

    sessions = relationship("Session", back_populates="member")
    game_participations = relationship("GameParticipant", back_populates="member")


# ==========================================
# نموذج الموظفين (Staff)
# ==========================================
class Staff(Base):
    __tablename__ = "staff"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    age = Column(Integer)
    address = Column(String)
    phone = Column(String)
    national_id_image = Column(String)
    role = Column(String) # Role/Shift
    
    tasks = relationship("Task", back_populates="assigned_to")


# ==========================================
# نموذج المهام (Tasks)
# ==========================================
class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    description = Column(String)
    assigned_to_id = Column(Integer, ForeignKey("staff.id"))
    status = Column(String, default="pending") # pending, completed
    deadline = Column(DateTime)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    assigned_to = relationship("Staff", back_populates="tasks")


# ==========================================
# نموذج الجلسات (Sessions) - Core
# ==========================================
class Session(Base):
    __tablename__ = "sessions"

    id = Column(Integer, primary_key=True, index=True)
    table_id = Column(Integer, ForeignKey("tables.id"))
    member_id = Column(Integer, ForeignKey("members.id"), nullable=True) # العضو الأساسي (الفاتورة باسمه)
    
    # Guest names (stored as comma separated string for simplicity if they aren't members)
    guest_names = Column(Text, nullable=True)
    number_of_people = Column(Integer, default=1)

    start_time = Column(DateTime, default=datetime.utcnow)
    end_time = Column(DateTime, nullable=True)
    
    is_active = Column(Boolean, default=True)
    
    # Financials
    total_hours_cost = Column(Float, default=0.0)
    total_products_cost = Column(Float, default=0.0)
    grand_total = Column(Float, default=0.0)
    
    payment_method = Column(String, nullable=True) # Cash, Visa, Wallet
    payment_details = Column(String, nullable=True) # Visa holder name / Wallet number

    table = relationship("Table", back_populates="sessions")
    member = relationship("Member", back_populates="sessions")
    orders = relationship("Order", back_populates="session")


# ==========================================
# نموذج المنتجات (Products) - Inventory/Menu
# ==========================================
class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    price = Column(Float)
    type = Column(String) # Food, Drink, Snack, Other
    stock = Column(Integer, default=0) # Inventory Count


# ==========================================
# نموذج الطلبات (Orders) inside a Session
# ==========================================
class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(Integer, ForeignKey("sessions.id"))
    product_name = Column(String) # Storing name to preserve history if product deleted
    price_at_time = Column(Float)
    quantity = Column(Integer, default=1)
    
    session = relationship("Session", back_populates="orders")


# ==========================================
# نموذج ليالي الألعاب (Entertainment Hub)
# ==========================================
class GameNight(Base):
    __tablename__ = "game_nights"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    date = Column(DateTime)
    games_list = Column(Text) # JSON or comma separated
    prizes_list = Column(Text)
    status = Column(String, default="upcoming") # upcoming, completed
    
    participants = relationship("GameParticipant", back_populates="game_night")


class GameParticipant(Base):
    __tablename__ = "game_participants"
    
    id = Column(Integer, primary_key=True, index=True)
    game_night_id = Column(Integer, ForeignKey("game_nights.id"))
    member_id = Column(Integer, ForeignKey("members.id"))
    
    has_won = Column(Boolean, default=False)
    prize_amount = Column(Float, default=0.0)
    
    game_night = relationship("GameNight", back_populates="participants")
    member = relationship("Member", back_populates="game_participations")


# ==========================================
# نموذج المصروفات والطلبات (Expenses & Requests)
# ==========================================
class Expense(Base):
    __tablename__ = "expenses"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    amount = Column(Float)
    date = Column(DateTime, default=datetime.utcnow)
    type = Column(String) # Request (Staff) or Direct Expense
    
    # For Requests
    status = Column(String, nullable=True) # pending, approved, rejected
    requested_by = Column(String, nullable=True) # Staff name


# ==========================================
# نموذج النظافة (Cleaning Checklist)
# ==========================================
class CleaningLog(Base):
    __tablename__ = "cleaning_logs"

    id = Column(Integer, primary_key=True, index=True)
    date = Column(DateTime, default=datetime.utcnow) # Stores date and time
    checked_bathrooms = Column(Boolean, default=False)
    checked_halls = Column(Boolean, default=False)
    staff_name = Column(String, nullable=True)
    status = Column(String) # Done, Missed
