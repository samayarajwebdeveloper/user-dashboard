import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUser } from "../services/api";
import MapView from "./MapView";
import Navbar from "../components/Navbar";
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState([]);

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


  useEffect(() => {
    getUser(id).then(setUser);
  }, []);

  if (!user) return <p>Loading...</p>;



  return (
    <>
      <Navbar />
      <div className="user-detail">
        <div style={{
          padding: "20px",
          boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)",
          borderRadius: "20px",
          border: "5px solid purple"
        }}>
          <h2>User details</h2>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <p>Company:{user.company}</p>
          <p>Age:{user.age}</p>
          <p>Address:{user.address}</p>
          <p>About:{user.about}</p>
          <p>Friends List:<br />
            {user.friends && user.friends.map((f, i) => {
              return <span key={i}>{f.name}<br /></span>
            })}
          </p>
          <p>Tags List:<br />
            {user.tags && user.tags.map((f, i) => {
              return <span key={i} style={{}}>{f}<br /></span>
            })}
          </p>

          {/* <MapView lat={user.latitude} lng={user.longitude} /> */}
          <div>
            <Button onClick={handleOpen}>View Location</Button>
            <Modal
              open={open}
              onClose={handleClose}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box sx={style}>
                <Typography id="modal-modal-title" variant="h6" component="h2">
                  Location
                </Typography>
                <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                  <MapView lat={user.latitude} lng={user.longitude} /> 
                </Typography>
              </Box>
            </Modal>
          </div>
        </div>
      </div>
    </>
  );
}