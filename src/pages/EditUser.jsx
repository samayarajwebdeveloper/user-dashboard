import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUser, updateUser } from "../services/api";
import Navbar from "../components/Navbar";
import { useDispatch } from "react-redux";
import { updateUserSuccess } from "../redux/slices/userSlice";

export default function EditUser() {
  const { id } = useParams();
  const [form, setForm] = useState({});
  const [err, setErr] = useState({});
  const nav = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    getUser(id).then(setForm); // ✅ pre-fill
  }, []);

  // ✅ SAME VALIDATION AS ADD USER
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
      await updateUser(id, form); // ✅ update db.json
      dispatch(updateUserSuccess(form)); // ✅ redux
      nav(`/users/${id}`);
    }
  };

  return (
    <>
      <Navbar />

      {/* 🔙 BACK BUTTON */}
      <div className="px-4 mt-4">
        <button
          onClick={() => nav("/users")}
          className="flex items-center gap-2 text-blue-600 hover:underline"
        >
          ← Back
        </button>
      </div>

      {/* FORM CONTAINER */}
      <div className="flex justify-center px-4 mt-6">
        <div
          className="
            w-full max-w-4xl
            bg-white
            shadow-xl
            rounded-2xl
            p-6 sm:p-8
            border-2 border-blue-400
          "
        >
          <h2 className="text-xl sm:text-2xl font-semibold text-center mb-6">
            Edit User
          </h2>

          {/* GRID FORM */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* NAME */}
            <div>
              <label>Name</label>
              <input
                value={form.name || ""}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.name}</p>
            </div>

            {/* EMAIL */}
            <div>
              <label>Email</label>
              <input
                value={form.email || ""}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.email}</p>
            </div>

            {/* AGE */}
            <div>
              <label>Age</label>
              <input
                type="number"
                value={form.age || ""}
                onChange={(e) =>
                  setForm({ ...form, age: +e.target.value })
                }
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.age}</p>
            </div>

            {/* COMPANY */}
            <div>
              <label>Company</label>
              <input
                value={form.company || ""}
                onChange={(e) =>
                  setForm({ ...form, company: e.target.value })
                }
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.company}</p>
            </div>

            {/* GENDER */}
            <div>
              <label>Gender</label>
              <input
                value={form.gender || ""}
                onChange={(e) =>
                  setForm({ ...form, gender: e.target.value })
                }
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.gender}</p>
            </div>

            {/* ADDRESS */}
            <div>
              <label>Address</label>
              <input
                value={form.address || ""}
                onChange={(e) =>
                  setForm({ ...form, address: e.target.value })
                }
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.address}</p>
            </div>

            {/* LAT */}
            <div>
              <label>Latitude</label>
              <input
                value={form.latitude || ""}
                onChange={(e) =>
                  setForm({ ...form, latitude: e.target.value })
                }
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.latitude}</p>
            </div>

            {/* LNG */}
            <div>
              <label>Longitude</label>
              <input
                value={form.longitude || ""}
                onChange={(e) =>
                  setForm({ ...form, longitude: e.target.value })
                }
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.longitude}</p>
            </div>

            {/* FRUIT */}
            <div>
              <label>Favorite Fruit</label>
              <input
                value={form.favoriteFruit || ""}
                onChange={(e) =>
                  setForm({ ...form, favoriteFruit: e.target.value })
                }
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.favoriteFruit}</p>
            </div>

            {/* TAGS */}
            <div>
              <label>Tags</label>
              <input
                value={form.tags || ""}
                onChange={(e) =>
                  setForm({ ...form, tags: e.target.value })
                }
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.tags}</p>
            </div>

            {/* FRIENDS */}
            <div>
              <label>Friends</label>
              <input
                value={form.friends || ""}
                onChange={(e) =>
                  setForm({ ...form, friends: e.target.value })
                }
                className="w-full border p-2 rounded-md"
              />
              <p className="text-red-500 text-sm">{err.friends}</p>
            </div>

          </div>

          {/* SUBMIT */}
          <div className="flex justify-center mt-6">
            <button
              onClick={submit}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            >
              Update User
            </button>
          </div>

        </div>
      </div>
    </>
  );
}