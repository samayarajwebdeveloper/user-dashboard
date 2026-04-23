import { useDispatch, useSelector } from "react-redux";
import { setSort, setFilter, resetFilters } from "../redux/slices/filterSlice";

export default function FilterPanel({ users }) {
    const dispatch = useDispatch();
    const filters = useSelector((state) => state.filters);
    const companies = ["all", ...new Set(users.map((u) => u.company))];
    const fruits = ["all", ...new Set(users.map((u) => u.favoriteFruit))];

    return (
        <div className="filters">

            <select
                value={filters.gender}
                onChange={(e) =>
                    dispatch(setFilter({ gender: e.target.value }))
                }
            >
                <option value="all">All Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
            </select>


            <select
                value={filters.company}
                onChange={(e) =>
                    dispatch(setFilter({ company: e.target.value }))
                }
            >
                {companies.map((c, i) => (
                    <option key={i} value={c}>{c}</option>
                ))}
            </select>


            <select
                value={filters.fruit}
                onChange={(e) =>
                    dispatch(setFilter({ fruit: e.target.value }))
                }
            >
                {fruits.map((f, i) => (
                    <option key={i} value={f}>{f}</option>
                ))}
            </select>


            <select
                value={filters.status}
                onChange={(e) =>
                    dispatch(setFilter({ status: e.target.value }))
                }
            >
                <option value="all">All</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
            </select>

            <select
                value={filters.ageRange}
                onChange={(e) =>
                    dispatch(setFilter({ ageRange: e.target.value }))
                }
            >
                <option value="all">All Age</option>
                <option value="18-25">18-25</option>
                <option value="26-35">26-35</option>
                <option value="36-50">36-50</option>
                <option value="50+">50+</option>
            </select>

            <button onClick={() => dispatch(resetFilters())}>
                Reset
            </button>
        </div>
    );
}