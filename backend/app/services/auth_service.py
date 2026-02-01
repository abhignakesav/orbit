from app.models.user import UserSignup, UserLogin, UserInDB
from app.database import get_users_collection
from app.utils import get_password_hash, verify_password, create_access_token
from datetime import timedelta
from app.config import settings
from bson import ObjectId

class AuthService:
    @staticmethod
    async def signup(user_data: UserSignup) -> dict:
        """Register a new user"""
        users_collection = get_users_collection()

        # Check if user already exists
        existing_user = await users_collection.find_one({"email": user_data.email})
        if existing_user:
            raise ValueError("Email already registered")

        # Hash password
        hashed_password = get_password_hash(user_data.password)

        # Create user document
        user_dict = {
            "email": user_data.email,
            "full_name": user_data.full_name,
            "role": user_data.role,
            "hashed_password": hashed_password,
            "profile_complete": False,
            "skills": [],
            "areas_of_interest": []
        }

        # Insert user
        result = await users_collection.insert_one(user_dict)

        # Create access token
        access_token = create_access_token(
            data={"sub": user_data.email},
            expires_delta=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
        )

        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "email": user_data.email,
                "full_name": user_data.full_name,
                "role": user_data.role
            }
        }

    @staticmethod
    async def login(login_data: UserLogin) -> dict:
        """Login user"""
        users_collection = get_users_collection()

        # Find user
        user = await users_collection.find_one({"email": login_data.email})
        if not user:
            raise ValueError("Invalid credentials")

        # Verify password
        if not verify_password(login_data.password, user["hashed_password"]):
            raise ValueError("Invalid credentials")

        # Create access token
        access_token = create_access_token(
            data={"sub": user["email"]},
            expires_delta=timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
        )

        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": str(user["_id"]),
                "email": user["email"],
                "full_name": user["full_name"],
                "role": user["role"],
                "skills": user.get("skills", []),
                "areas_of_interest": user.get("areas_of_interest", [])
            }
        }

    @staticmethod
    async def get_user_by_email(email: str) -> dict:
        """Get user by email"""
        users_collection = get_users_collection()
        user = await users_collection.find_one({"email": email})

        if not user:
            return None

        user["id"] = str(user["_id"])
        return user

    @staticmethod
    async def update_user_profile(email: str, updates: dict) -> dict:
        """Update user profile"""
        users_collection = get_users_collection()

        # Update user
        result = await users_collection.update_one(
            {"email": email},
            {"$set": updates}
        )

        if result.modified_count == 0:
            raise ValueError("User not found or no changes made")

        # Get updated user
        updated_user = await users_collection.find_one({"email": email})
        updated_user["id"] = str(updated_user["_id"])

        return updated_user
