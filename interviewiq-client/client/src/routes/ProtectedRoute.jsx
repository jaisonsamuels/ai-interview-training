import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Loader from "../components/common/Loader";

const ProtectedRoute = ({ children }) => {
  const { firebaseUser, loading } = useAuth();

  if (loading) return <Loader fullScreen />;
  if (!firebaseUser) return <Navigate to="/login" replace />;

  return children;
};

export default ProtectedRoute;
