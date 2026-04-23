import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  fetchUsersStart,
  fetchUsersSuccess,
  deleteUser,
} from "../redux/slices/userSlice";
import { setSort } from "../redux/slices/filterSlice";
import { getUsers } from "../services/api";
import UserCard from "../components/UserCard";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import useDebounce from "../hooks/useDebounce";
import TableView from "../components/TableView";

export default function Users() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { users } = useSelector((state) => state.users);
  const filters = useSelector((state) => state.filters);

  const [isTableView, setIsTableView] = useState(() => {
    return JSON.parse(localStorage.getItem("viewMode")) || false;
  });
  const [page, setPage] = useState(1);


  const debounced = useDebounce(filters.search || "", 500);

  useEffect(() => {
    const fetchData = async () => {
      dispatch(fetchUsersStart());
      const data = await getUsers();
      dispatch(fetchUsersSuccess(data));
    };
    fetchData();
  }, []);

  useEffect(() => {
    localStorage.setItem("viewMode", JSON.stringify(isTableView));
  }, [isTableView]);

  let data = users.filter((u) =>
    (u.name || "").toLowerCase().includes(debounced.toLowerCase()) ||
    (u.email || "").toLowerCase().includes(debounced.toLowerCase()) ||
    (u.company || "").toLowerCase().includes(debounced.toLowerCase())
  );

  if (filters.gender !== "all") {
    data = data.filter((u) => u.gender === filters.gender);
  }

  if (filters.company !== "all") {
    data = data.filter((u) => u.company === filters.company);
  }

  if (filters.fruit !== "all") {
    data = data.filter((u) => u.favoriteFruit === filters.fruit);
  }

  if (filters.status !== "all") {
    data = data.filter((u) =>
      filters.status === "active" ? u.isActive : !u.isActive
    );
  }

  if (filters.ageRange !== "all") {
    if (filters.ageRange === "18-25") {
      data = data.filter((u) => u.age >= 18 && u.age <= 25);
    } else if (filters.ageRange === "26-35") {
      data = data.filter((u) => u.age >= 26 && u.age <= 35);
    } else if (filters.ageRange === "36-50") {
      data = data.filter((u) => u.age >= 36 && u.age <= 50);
    } else {
      data = data.filter((u) => u.age > 50);
    }
  }

  if (filters.sortBy === "name") {
    data = [...data].sort((a, b) => a.name.localeCompare(b.name));
  }

  if (filters.sortBy === "age") {
    data = [...data].sort((a, b) => a.age - b.age);
  }

  if (filters.sortBy === "company") {
    data = [...data].sort((a, b) =>
      a.company.localeCompare(b.company)
    );
  }

  const perPage = 6;
  const paginated = data.slice((page - 1) * perPage, page * perPage);

  const handleDelete = (id) => {
    dispatch(deleteUser(id));
  };

  return (
    <div>
      <Navbar />

      <div className="px-4 mt-4">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-blue-600 hover:underline"
        >
          ← Back
        </button>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 px-4 mt-4">

        <div className="w-full md:w-1/2">
          <SearchBar />
        </div>

        <div className="flex gap-4 items-center flex-wrap justify-center">
          <select
            onChange={(e) => dispatch(setSort(e.target.value))}
            className="border px-3 py-1 rounded-md"
          >
            <option value="">Sort</option>
            <option value="name">Name</option>
            <option value="age">Age</option>
            <option value="company">Company</option>
          </select>

          <button
            onClick={() => navigate("/add-user")}
            className="bg-blue-600 text-white px-4 py-1 rounded-md hover:bg-blue-700"
          >
            Add User
          </button>
        </div>
      </div>

      <div className="px-4 mt-4">
        <FilterPanel users={users} />
      </div>

      <div className="px-4 mt-4 flex justify-end">
        <button
          onClick={() => setIsTableView(!isTableView)}
          className="bg-gray-200 px-4 py-1 rounded-md hover:bg-gray-300"
        >
          {isTableView ? "Card View" : "Table View"}
        </button>
      </div>

      {isTableView ? (
        <div className="px-4 mt-4 overflow-x-auto">
          <TableView data={paginated} onDelete={handleDelete} />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4 mt-4">
          {paginated.map((u) => (
            <UserCard key={u.id} user={u} onDelete={handleDelete} />
          ))}
        </div>
      )}

      <div className="px-4 mt-6 flex justify-center">
        <Pagination
          total={data.length}
          perPage={perPage}
          page={page}
          setPage={setPage}
        />
      </div>
    </div>
  );
}