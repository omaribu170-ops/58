from sqlalchemy.orm import Session
from datetime import datetime
import models, schemas

# =======================
# Tables CRUD
# =======================
def get_tables(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Table).offset(skip).limit(limit).all()

def create_table(db: Session, table: schemas.TableCreate):
    db_table = models.Table(**table.dict())
    db.add(db_table)
    db.commit()
    db.refresh(db_table)
    return db_table

# =======================
# Members CRUD
# =======================
def get_member_by_phone(db: Session, phone: str):
    return db.query(models.Member).filter(models.Member.phone == phone).first()

def get_members(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Member).offset(skip).limit(limit).all()

def create_member(db: Session, member: schemas.MemberCreate):
    # Generate simple affiliate code if not present (logic can be improved)
    affiliate_code = member.affiliate_code
    if not affiliate_code:
        affiliate_code = f"{member.name[:3].upper()}{member.phone[-4:]}"
        
    db_member = models.Member(
        name=member.name,
        phone=member.phone,
        email=member.email,
        gender=member.gender,
        affiliate_code=affiliate_code
    )
    db.add(db_member)
    db.commit()
    db.refresh(db_member)
    return db_member

# =======================
# Products CRUD
# =======================
def get_products(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Product).offset(skip).limit(limit).all()

def create_product(db: Session, product: schemas.ProductCreate):
    db_product = models.Product(**product.dict())
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

# =======================
# Sessions CRUD (The Complex Part)
# =======================
def create_session(db: Session, session: schemas.SessionCreate):
    db_session = models.Session(
        table_id=session.table_id,
        member_id=session.member_id,
        guest_names=session.guest_names,
        number_of_people=session.number_of_people,
        start_time=datetime.utcnow(),
        is_active=True
    )
    db.add(db_session)
    db.commit()
    db.refresh(db_session)
    return db_session

def get_active_sessions(db: Session):
    return db.query(models.Session).filter(models.Session.is_active == True).all()

def get_session(db: Session, session_id: int):
    return db.query(models.Session).filter(models.Session.id == session_id).first()

def add_order_to_session(db: Session, session_id: int, order: schemas.OrderCreate):
    # Check if session is active
    session = get_session(db, session_id)
    if not session or not session.is_active:
        return None
    
    db_order = models.Order(
        session_id=session_id,
        product_name=order.product_name,
        price_at_time=order.price_at_time,
        quantity=order.quantity
    )
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    
    # Update running total for products? Or calc at end. 
    # Let's calc at end to be safe, but we can query it anytime.
    return db_order

def end_session(db: Session, session_id: int, end_data: schemas.SessionEnd):
    session = get_session(db, session_id)
    if not session or not session.is_active:
        return None

    # 1. Calculate Time Cost
    end_time = datetime.utcnow()
    duration = end_time - session.start_time
    hours_spent = duration.total_seconds() / 3600
    
    # Logic: If < 1 hour, maybe count as 1? Let's just do exact float for now.
    # The prompt said "number of people * price per hour * hours"
    table = db.query(models.Table).filter(models.Table.id == session.table_id).first()
    
    price_per_hour = table.price_per_hour if table else 0
    time_cost = hours_spent * price_per_hour * session.number_of_people

    # 2. Calculate Orders Cost
    orders_cost = 0
    for order in session.orders:
        orders_cost += (order.price_at_time * order.quantity)

    # 3. Update Session
    session.end_time = end_time
    session.is_active = False
    session.total_hours_cost = round(time_cost, 2)
    session.total_products_cost = round(orders_cost, 2)
    session.grand_total = round(time_cost + orders_cost, 2)
    session.payment_method = end_data.payment_method
    session.payment_details = end_data.payment_details
    
    # 4. Update Member Stats (if member exists)
    if session.member_id:
        member = db.query(models.Member).filter(models.Member.id == session.member_id).first()
        if member:
            member.total_hours_spent += hours_spent
            member.total_money_spent += session.grand_total
            
            # If Wallet Payment, deduct
            if end_data.payment_method == "Wallet":
                member.wallet_balance -= session.grand_total

    db.commit()
    db.refresh(session)
    return session
