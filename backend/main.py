from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

import models, schemas, crud
from database import engine, get_db

# Create Tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Co-working Space System")

# CORS Setup (Allow Frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, change to specific domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Co-working System API"}

# =======================
# Tables Endpoints
# =======================
@app.post("/tables/", response_model=schemas.Table)
def create_table(table: schemas.TableCreate, db: Session = Depends(get_db)):
    return crud.create_table(db=db, table=table)

@app.get("/tables/", response_model=List[schemas.Table])
def read_tables(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_tables(db, skip=skip, limit=limit)

# =======================
# Members Endpoints
# =======================
@app.post("/members/", response_model=schemas.Member)
def create_member(member: schemas.MemberCreate, db: Session = Depends(get_db)):
    db_member = crud.get_member_by_phone(db, phone=member.phone)
    if db_member:
        raise HTTPException(status_code=400, detail="Phone already registered")
    return crud.create_member(db=db, member=member)

@app.get("/members/", response_model=List[schemas.Member])
def read_members(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_members(db, skip=skip, limit=limit)

# =======================
# Products Endpoints
# =======================
@app.post("/products/", response_model=schemas.Product)
def create_product(product: schemas.ProductCreate, db: Session = Depends(get_db)):
    return crud.create_product(db=db, product=product)

@app.get("/products/", response_model=List[schemas.Product])
def read_products(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_products(db, skip=skip, limit=limit)

# =======================
# Sessions Endpoints
# =======================
@app.post("/sessions/", response_model=schemas.Session)
def start_session(session: schemas.SessionCreate, db: Session = Depends(get_db)):
    return crud.create_session(db=db, session=session)

@app.get("/sessions/active", response_model=List[schemas.Session])
def read_active_sessions(db: Session = Depends(get_db)):
    return crud.get_active_sessions(db)

@app.post("/sessions/{session_id}/orders/", response_model=schemas.Order)
def add_order(session_id: int, order: schemas.OrderCreate, db: Session = Depends(get_db)):
    db_order = crud.add_order_to_session(db, session_id, order)
    if db_order is None:
        raise HTTPException(status_code=404, detail="Session not found or not active")
    return db_order

@app.post("/sessions/{session_id}/end", response_model=schemas.Session)
def end_session(session_id: int, end_data: schemas.SessionEnd, db: Session = Depends(get_db)):
    db_session = crud.end_session(db, session_id, end_data)
    if db_session is None:
        raise HTTPException(status_code=404, detail="Session not found or not active")
    return db_session
