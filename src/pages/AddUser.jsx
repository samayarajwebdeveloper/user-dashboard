import { useState } from "react";
import { addUser } from "../services/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useDispatch } from "react-redux";
import { addUserSuccess } from "../redux/slices/userSlice";

export default function AddUser() {
  const [form, setForm] = useState({});
  const [err, setErr] = useState({});
  const nav = useNavigate();
  const dispatch = useDispatch();

  const validate = () => {
    let e = {};

    if (!form.name || form.name.length < 3)
      e.name = "Name must be at least 3 characters";

    if (!/\S+@\S+\.\S+/.test(form.email))
      e.email = "Enter valid email";

    if (!form.age || form.age < 18)
      e.age = "Age must be 18+";

    if (!form.company) e.company = "Company required";

    if (!form.gender) e.gender = "Gender required";

    if (!form.address || form.address.length < 5)
      e.address = "Address too short";

    if (!form.latitude || isNaN(form.latitude))
      e.latitude = "Invalid latitude";

    if (!form.longitude || isNaN(form.longitude))
      e.longitude = "Invalid longitude";

    if (!form.favoriteFruit)
      e.favoriteFruit = "Favorite fruit required";

    if (!form.tags)
      e.tags = "Enter at least one tag";

    if (!form.friends)
      e.friends = "Enter at least one friend";

    return e;
  };

  const submit = async () => {
    const e = validate();
    setErr(e);

    if (Object.keys(e).length === 0) {
      await addUser(form);
      dispatch(addUserSuccess(form));
      nav("/users");
    }
  };

  return (
    <>
      <Navbar />

      <div className="px-4 mt-4">
        <button
          onClick={() => nav("/users")}
          className="flex items-center gap-2 text-blue-600 hover:underline"
        >
          ← Back
        </button>
      </div>

      <div className="flex justify-center px-4 mt-6">
        <div
          className="
          w-full max-w-4xl
          bg-white
          shadow-xl
          rounded-2xl
          p-6 sm:p-8
          border-2 border-orange-400
        "
        >
          <h2 className="text-xl sm:text-2xl font-semibold text-center mb-6">
            Add User
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label>Name</label>
              <input
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.name}</p>
            </div>

            <div>
              <label>Email</label>
              <input
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.email}</p>
            </div>

            <div>
              <label>Age</label>
              <input
                type="number"
                onChange={(e) => setForm({ ...form, age: +e.target.value })}
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.age}</p>
            </div>

            <div>
              <label>Company</label>
              <input
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.company}</p>
            </div>

            <div>
              <label>Gender</label>
              <input
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.gender}</p>
            </div>

            <div>
              <label>Address</label>
              <input
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.address}</p>
            </div>

            <div>
              <label>Latitude</label>
              <input
                onChange={(e) => setForm({ ...form, latitude: e.target.value })}
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.latitude}</p>
            </div>

            <div>
              <label>Longitude</label>
              <input
                onChange={(e) => setForm({ ...form, longitude: e.target.value })}
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.longitude}</p>
            </div>

            <div>
              <label>Favorite Fruit</label>
              <input
                onChange={(e) =>
                  setForm({ ...form, favoriteFruit: e.target.value })
                }
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.favoriteFruit}</p>
            </div>

            <div>
              <label>Tags</label>
              <input
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.tags}</p>
            </div>

            <div>
              <label>Friends</label>
              <input
                onChange={(e) => setForm({ ...form, friends: e.target.value })}
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.friends}</p>
            </div>

          </div>

          <div className="flex justify-center mt-6">
            <button
              onClick={submit}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Add User
            </button>
          </div>

        </div>
      </div>
    </>
  );
}