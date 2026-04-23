import { useNavigate } from "react-router-dom";

function UserCard({ user, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <img src={user.profilePic} width="80" />
      <h3>Name: {user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Company: {user.company}</p>
      <p>Age: {user.age}</p>
      <div style={{
        display:"flex",
        gap:"10px"
      }}>
        <button onClick={() => navigate(`/users/${user.id}`)} style={{padding:'5px',width:"100px", borderRadius:"10px",backgroundColor:"indigo",color:"white"}}>View</button>
        <button onClick={() => navigate(`/edit-user/${user.id}`)} style={{padding:'5px',width:"100px", borderRadius:"10px", backgroundColor:"green", color:"white"}}>Edit</button>
        <button onClick={() => onDelete(user.id)} style={{padding:'5px',width:"100px", borderRadius:"10px", backgroundColor:"orange", color:"white"}}>Delete</button>
      </div>
    </div>
  );
}

export default UserCard;