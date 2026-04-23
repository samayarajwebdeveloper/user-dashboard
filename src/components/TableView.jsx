import React from "react";
import { useNavigate } from "react-router-dom";

const TableView = ({ data, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="w-full overflow-x-auto px-4">

      <table className="min-w-full border border-gray-300 rounded-lg overflow-hidden">

        {/* HEADER */}
        <thead className="bg-gray-200 text-sm sm:text-base">
          <tr>
            <th className="p-3 text-left">ID</th>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Email</th>
            <th className="p-3 text-left">Company</th>
            <th className="p-3 text-left">Age</th>
            <th className="p-3 text-center">Actions</th>
          </tr>
        </thead>

        {/* BODY */}
        <tbody>
          {data.map((user) => (
            <tr
              key={user.id}
              className="border-t hover:bg-gray-50 text-sm sm:text-base"
            >
              <td className="p-3">{user.id}</td>
              <td className="p-3">{user.name}</td>
              <td className="p-3 break-all">{user.email}</td>
              <td className="p-3">{user.company}</td>
              <td className="p-3">{user.age}</td>

              {/* ACTION BUTTONS */}
              <td className="p-3">
                <div className="flex flex-wrap gap-2 justify-center">

                  <button
                    onClick={() => navigate(`/users/${user.id}`)}
                    className="px-3 py-1 bg-indigo-600 text-white rounded-md text-xs sm:text-sm hover:bg-indigo-700"
                  >
                    View
                  </button>

                  <button
                    onClick={() => navigate(`/edit-user/${user.id}`)}
                    className="px-3 py-1 bg-green-600 text-white rounded-md text-xs sm:text-sm hover:bg-green-700"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => onDelete(user.id)}
                    className="px-3 py-1 bg-orange-500 text-white rounded-md text-xs sm:text-sm hover:bg-orange-600"
                  >
                    Delete
                  </button>

                </div>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default TableView;