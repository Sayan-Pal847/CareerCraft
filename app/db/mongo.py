import certifi
from motor.motor_asyncio import AsyncIOMotorClient
from app.config import settings

class Database:
    client: AsyncIOMotorClient = None

db = Database()

async def get_database():
    return db.client["careercraft_db"]

async def connect_to_mongo():
    print("Connecting to MongoDB (Insecure Mode)...")
    try:
        # STRATEGY: FORCE INSECURE CONNECTION
        # This flags tell the driver: "I don't care if the certificate looks wrong, just connect."
        db.client = AsyncIOMotorClient(
            settings.MONGO_URI,
            tls=True,
            tlsAllowInvalidCertificates=True,  # <--- CRITICAL: Bypasses the SSL Handshake Error
            tlsAllowInvalidHostnames=True,     # <--- CRITICAL: Bypasses Hostname errors
            serverSelectionTimeoutMS=5000
        )
        
        # Test connection
        await db.client.admin.command('ping')
        print("Connected to MongoDB Atlas")
        
    except Exception as e:
        print(f"Connection Failed: {e}")

async def close_mongo_connection():
    if db.client:
        db.client.close()
        print("MongoDB connection closed")