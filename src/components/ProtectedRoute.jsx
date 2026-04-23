import { Navigate } from "react-router-dom";
import { useSelector } from 'react-redux';
export default function ProtectedRoute({ children }) {

    // const { isAuthenticated } = useSelector((state) => state.auth);
  const userName = JSON.parse(localStorage.getItem("auth")) || {};
    
    
    if(!userName.isAuthenticated){
      return <Navigate to={"/login"} replace/>
    }
    return children;
}



