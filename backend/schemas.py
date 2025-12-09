from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime

# =======================
# Table Schemas
# =======================
class TableBase(BaseModel):
    name: str
    image_url: Optional[str] = None
    capacity: int
    price_per_hour: float

class TableCreate(TableBase):
    pass

class Table(TableBase):
    id: int
    class Config:
        orm_mode = True

# =======================
# Member Schemas
# =======================
class MemberBase(BaseModel):
    name: str
    phone: str
    email: Optional[str] = None
    gender: Optional[str] = None
    affiliate_code: Optional[str] = None

class MemberCreate(MemberBase):
    pass

class Member(MemberBase):
    id: int
    wallet_balance: float
    total_hours_spent: float
    total_money_spent: float
    class Config:
        orm_mode = True

# =======================
# Product Schemas
# =======================
class ProductBase(BaseModel):
    name: str
    price: float
    type: str
    stock: int

class ProductCreate(ProductBase):
    pass

class Product(ProductBase):
    id: int
    class Config:
        orm_mode = True

# =======================
# Order Schemas
# =======================
class OrderCreate(BaseModel):
    product_name: str
    price_at_time: float
    quantity: int

class Order(OrderCreate):
    id: int
    session_id: int
    class Config:
        orm_mode = True

# =======================
# Session Schemas
# =======================
class SessionCreate(BaseModel):
    table_id: int
    member_id: Optional[int] = None # If registered member
    guest_names: Optional[str] = None # If guest
    number_of_people: int

class SessionEnd(BaseModel):
    payment_method: str # Cash, Visa, Wallet
    payment_details: Optional[str] = None

class Session(BaseModel):
    id: int
    table_id: int
    member_id: Optional[int]
    guest_names: Optional[str]
    number_of_people: int
    start_time: datetime
    end_time: Optional[datetime]
    is_active: bool
    total_hours_cost: float
    total_products_cost: float
    grand_total: float
    payment_method: Optional[str]
    
    orders: List[Order] = []
    table: Optional[Table] = None
    member: Optional[Member] = None

    class Config:
        orm_mode = True
