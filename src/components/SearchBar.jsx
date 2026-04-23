import { useSelector, useDispatch } from "react-redux";
import { setSearch } from "../redux/slices/filterSlice";


function SearchBar() {

  const dispatch = useDispatch()
    const filter = useSelector((state)=>state.filters)

  return (
    <div>
      <label>Search: </label>
      <input
        placeholder="Search..."
        value={filter.search}
        onChange={(e)=>dispatch(setSearch(e.target.value))}
        style={{
          padding: "5px",
          width: "200px",
          marginBottom:"10px",
          borderRadius:"10px"
        }}
      />
    </div>
  );
}

export default SearchBar;