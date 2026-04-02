from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List, Dict
import random
import os
import asyncio
import re

app = FastAPI(title="Inclusive Kiosk Backend (AI Powered)")

# 🌐 CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 🍽️ MENU
menu_items = [
    # Rice
    {"id": 1, "name": "Steamed Rice", "price": 80, "category": "Rice"},
    {"id": 2, "name": "Fried Rice", "price": 120, "category": "Rice"},
    {"id": 3, "name": "Biryani", "price": 180, "category": "Rice"},
    {"id": 4, "name": "Lemon Rice", "price": 90, "category": "Rice"},
    # Bread
    {"id": 5, "name": "Naan", "price": 40, "category": "Bread"},
    {"id": 6, "name": "Roti", "price": 20, "category": "Bread"},
    {"id": 7, "name": "Paratha", "price": 50, "category": "Bread"},
    {"id": 8, "name": "Garlic Bread", "price": 60, "category": "Bread"},
    # Drinks
    {"id": 9, "name": "Masala Chai", "price": 30, "category": "Drinks"},
    {"id": 10, "name": "Fresh Juice", "price": 60, "category": "Drinks"},
    {"id": 11, "name": "Lassi", "price": 50, "category": "Drinks"},
    {"id": 12, "name": "Cold Coffee", "price": 80, "category": "Drinks"},
    # Snacks
    {"id": 13, "name": "Samosa", "price": 25, "category": "Snacks"},
    {"id": 14, "name": "Vada Pav", "price": 35, "category": "Snacks"},
    {"id": 15, "name": "Dosa", "price": 70, "category": "Snacks"},
    {"id": 16, "name": "Idli", "price": 40, "category": "Snacks"},
]

# 🧾 MODELS
class AIRequest(BaseModel):
    message: str

class CartItem(BaseModel):
    id: int
    quantity: int = 1

# 🛒 CART
cart: List[Dict] = []

# ❤️ HEALTH
@app.get("/")
def home():
    return {"message": "Backend running 🚀"}

@app.get("/api/health")
def health():
    return {"status": "ok", "message": "Backend running 🚀"}

# 📋 MENU
@app.get("/api/menu")
def get_menu():
    return menu_items

# 🛒 CART
@app.post("/api/cart")
def add_cart(item: CartItem):
    menu_item = next((m for m in menu_items if m["id"] == item.id), None)
    if not menu_item:
        raise HTTPException(status_code=404, detail="Item not found")

    for c in cart:
        if c["id"] == item.id:
            c["quantity"] += item.quantity
            return cart

    cart.append({
        "id": menu_item["id"],
        "name": menu_item["name"],
        "price": menu_item["price"],
        "quantity": item.quantity
    })
    return cart

@app.get("/api/cart")
def get_cart():
    total = sum(i["price"] * i["quantity"] for i in cart)
    return {"cart": cart, "total": total}

# 🤖 AI ENGINE (FINAL)
def process_ai(text: str):
    t = text.lower()

    # quantity
    match = re.search(r'(\d+)', t)
    # also try text numbers like "two"
    if not match:
        text_nums = {"one": 1, "two": 2, "three": 3, "four": 4, "five": 5}
        for word, num in text_nums.items():
            if word in t:
                qty = num
                break
        else:
            qty = 1
    else:
        qty = int(match.group(1))

    if any(x in t for x in ["menu", "options"]):
        return {"reply": "We have Rice, Bread, Drinks, and Snacks. What would you like?", "action": "MENU"}

    # specific items
    if "fried rice" in t:
        return {"reply": f"Added {qty} Fried Rice to your order", "action": "ADD", "item_id": 2, "qty": qty}
    if "lemon rice" in t:
        return {"reply": f"Added {qty} Lemon Rice to your order", "action": "ADD", "item_id": 4, "qty": qty}
    if "biryani" in t:
        return {"reply": f"Added {qty} Biryani to your order", "action": "ADD", "item_id": 3, "qty": qty}
    if "steamed rice" in t or "rice" in t:
        return {"reply": f"Added {qty} Steamed Rice to your order", "action": "ADD", "item_id": 1, "qty": qty}
        
    if "garlic bread" in t:
        return {"reply": f"Added {qty} Garlic Bread to your order", "action": "ADD", "item_id": 8, "qty": qty}
    if "naan" in t:
        return {"reply": f"Added {qty} Naan to your order", "action": "ADD", "item_id": 5, "qty": qty}
    if "roti" in t:
        return {"reply": f"Added {qty} Roti to your order", "action": "ADD", "item_id": 6, "qty": qty}
    if "paratha" in t or "bread" in t:
        return {"reply": f"Added {qty} Paratha to your order", "action": "ADD", "item_id": 7, "qty": qty}
        
    if "chai" in t or "tea" in t:
        return {"reply": f"Added {qty} Masala Chai to your order", "action": "ADD", "item_id": 9, "qty": qty}
    if "coffee" in t:
        return {"reply": f"Added {qty} Cold Coffee to your order", "action": "ADD", "item_id": 12, "qty": qty}
    if "lassi" in t:
        return {"reply": f"Added {qty} Lassi to your order", "action": "ADD", "item_id": 11, "qty": qty}
    if "juice" in t or "drink" in t:
        return {"reply": f"Added {qty} Fresh Juice to your order", "action": "ADD", "item_id": 10, "qty": qty}
        
    if "samosa" in t or "snack" in t:
        return {"reply": f"Added {qty} Samosa to your order", "action": "ADD", "item_id": 13, "qty": qty}
    if "vada" in t or "pav" in t:
        return {"reply": f"Added {qty} Vada Pav to your order", "action": "ADD", "item_id": 14, "qty": qty}
    if "dosa" in t:
        return {"reply": f"Added {qty} Dosa to your order", "action": "ADD", "item_id": 15, "qty": qty}
    if "idli" in t:
        return {"reply": f"Added {qty} Idli to your order", "action": "ADD", "item_id": 16, "qty": qty}

    if "total" in t:
        return {"reply": "TOTAL", "action": "TOTAL"}

    if "pay" in t or "checkout" in t:
        return {"reply": "Proceeding to payment", "action": "PAY"}

    if "help" in t:
        return {"reply": "I can help you add items, check your total, or pay. Try saying 'add 2 biryani' or 'what is the total'.", "action": "HELP"}

    return {"reply": "Sorry I didn't understand. Try saying add biryani, or what is my total.", "action": "UNKNOWN"}

# 🤖 API
@app.post("/api/ai")
async def ai(req: AIRequest):
    return process_ai(req.message)

# ▶️ RUN
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=5000, reload=True)