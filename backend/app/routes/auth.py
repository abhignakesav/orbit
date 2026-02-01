from fastapi import APIRouter, HTTPException, Depends, Header
from app.models.user import UserSignup, UserLogin, Token
from app.services.auth_service import AuthService
from app.utils.jwt_utils import decode_token
from typing import Optional

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

async def get_current_user(authorization: Optional[str] = Header(None)):
    """Dependency to get current user from token"""
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")

    token = authorization.split(" ")[1]
    payload = decode_token(token)

    if not payload:
        raise HTTPException(status_code=401, detail="Invalid token")

    email = payload.get("sub")
    if not email:
        raise HTTPException(status_code=401, detail="Invalid token")

    user = await AuthService.get_user_by_email(email)
    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    return user

@router.post("/signup", response_model=dict)
async def signup(user_data: UserSignup):
    """Register a new user"""
    try:
        result = await AuthService.signup(user_data)
        return result
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Signup failed: {str(e)}")

@router.post("/login", response_model=dict)
async def login(login_data: UserLogin):
    """Login user"""
    try:
        result = await AuthService.login(login_data)
        return result
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Login failed: {str(e)}")

@router.get("/me", response_model=dict)
async def get_current_user_info(current_user: dict = Depends(get_current_user)):
    """Get current user information"""
    return {
        "id": current_user["id"],
        "email": current_user["email"],
        "full_name": current_user["full_name"],
        "role": current_user["role"],
        "skills": current_user.get("skills", []),
        "areas_of_interest": current_user.get("areas_of_interest", []),
        "profile_complete": current_user.get("profile_complete", False)
    }

@router.put("/profile", response_model=dict)
async def update_profile(
    updates: dict,
    current_user: dict = Depends(get_current_user)
):
    """Update user profile"""
    try:
        # Only allow updating certain fields
        allowed_fields = ["full_name", "skills", "areas_of_interest", "profile_complete"]
        filtered_updates = {k: v for k, v in updates.items() if k in allowed_fields}

        updated_user = await AuthService.update_user_profile(
            current_user["email"],
            filtered_updates
        )

        return {
            "message": "Profile updated successfully",
            "user": {
                "id": updated_user["id"],
                "email": updated_user["email"],
                "full_name": updated_user["full_name"],
                "skills": updated_user.get("skills", []),
                "areas_of_interest": updated_user.get("areas_of_interest", [])
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
