import axios from "axios";
import { useState, useEffect } from "react";

export function useAuth() {
  const [isAuth, setIsAuth] = useState<boolean>(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    setIsAuth(!!accessToken);
    setIsLoadingAuth(false);
  }, []);

  const signOut = async () => {
    localStorage.removeItem("accessToken");
    setIsAuth(false);
    try {
      await axios.post(
        "http://localhost:3000/auth/sign-out",
        {},
        { withCredentials: true },
      );
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  const signIn = (accessToken: string) => {
    localStorage.setItem("accessToken", accessToken);
    setIsAuth(true);
  };

  return { isAuth, signOut, signIn, isLoadingAuth };
}
