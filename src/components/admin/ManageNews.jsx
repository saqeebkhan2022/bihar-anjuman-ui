import React, { useState } from "react";
import {
  MdAddCircle,
  MdCloudUpload,
  MdDelete,
  MdEdit,
  MdNewspaper,
} from "react-icons/md";

const ManageNews = () => {
  const [newsList, setNewsList] = useState([]);
  const [formData, setFormData] = useState({ title: "", text: "", image: "" });

  const handleAdd = (e) => {
    e.preventDefault();
    setNewsList([...newsList, { ...formData, id: Date.now() }]);
    setFormData({ title: "", text: "", image: "" });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <MdNewspaper className="text-green-700" /> Manage News Cards
        </h2>
      </div>

      {/* Form Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
          <MdAddCircle className="text-green-600" /> Add New Card
        </h3>
        <form
          onSubmit={handleAdd}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <input
            type="text"
            placeholder="News Title"
            className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            required
          />
          <input
            type="text"
            placeholder="Image URL (e.g., Unsplash link)"
            className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-green-500"
            value={formData.image}
            onChange={(e) =>
              setFormData({ ...formData, image: e.target.value })
            }
            required
          />
          <textarea
            placeholder="Short Description..."
            className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-green-500 md:col-span-2"
            value={formData.text}
            onChange={(e) => setFormData({ ...formData, text: e.target.value })}
            required
          />
          <button className="bg-green-700 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 hover:bg-green-800 transition">
            <MdCloudUpload className="text-xl" /> Publish to Home
          </button>
        </form>
      </div>

      {/* List / Management Table */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 font-bold text-sm text-gray-600">Image</th>
              <th className="p-4 font-bold text-sm text-gray-600">Title</th>
              <th className="p-4 font-bold text-sm text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {newsList.map((item) => (
              <tr
                key={item.id}
                className="border-b last:border-0 hover:bg-gray-50"
              >
                <td className="p-4">
                  <img
                    src={item.image}
                    className="w-16 h-10 object-cover rounded"
                    alt=""
                  />
                </td>
                <td className="p-4 font-medium text-gray-800">{item.title}</td>
                <td className="p-4 flex gap-2">
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                    <MdEdit />
                  </button>
                  <button className="p-2 text-red-600 hover:bg-red-50 rounded">
                    <MdDelete />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {newsList.length === 0 && (
          <p className="p-8 text-center text-gray-400 italic">
            No news items added yet.
          </p>
        )}
      </div>
    </div>
  );
};

export default ManageNews;
