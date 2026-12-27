
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import api from "../../services/api";
import { setUser } from "./authSlice";

const AuthInitializer = ({ children }) => {
  const dispatch = useDispatch();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const checkAuth = async () => {
      try {
        const response = await api.get("/users/current-user");

        if (isMounted) {
          dispatch(setUser(response.data?.data || null));
        }
      } catch (error) {
        // No valid login session exists
        if (isMounted) {
          dispatch(setUser(null));
        }
      } finally {
        if (isMounted) {
          setChecking(false);
        }
      }
    };

    checkAuth();

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Checking your session...</p>
      </div>
    );
  }

  return children;
};

export default AuthInitializer;
