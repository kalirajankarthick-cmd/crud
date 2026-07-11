import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const initial = [
    {
      id: 1,
      name: "karthi",
      price: 1000
    },
    {
      id: 2,
      name: "kai",
      price: 800
    },
    {
      id: 3,
      name: "kart",
      price: 900
    }
  ];

  const [data, setData] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: ""
  });
  const [edit, setEdit] = useState(false);
  const [editingId, setEditingId] = useState(null); // ← Track which item is being edited

  useEffect(() => {
    setData(initial);
  }, []);

  const handleDelete = (id) => {
    const newData = data.filter((item) => item.id !== id);
    setData(newData);
  };

  const handleEdit = (id) => {
    const itemToEdit = data.find((item) => item.id === id);
    setForm({
      name: itemToEdit.name,
      price: itemToEdit.price.toString() // ← Convert to string for input
    });
    setEdit(true);
    setEditingId(id); // ← Store the ID
  };

  const addItem = () => {
    // validation: name and price required
    if (!form.name.trim() || !form.price.trim()) {
      alert('Please fill in both name and price.');
      return;
    }
    const priceNum = parseFloat(form.price);
    if (isNaN(priceNum) || priceNum < 0) {
      alert('Price must be a positive number.');
      return;
    }
    // generate a new id (max id + 1, fallback to 1 if empty)
    const newId = data.length > 0 ? Math.max(...data.map(item => item.id)) + 1 : 1;
    const newItem = {
      id: newId,
      name: form.name.trim(),
      price: priceNum,
    };
    setData([...data, newItem]);
    resetForm();
  };

  const resetForm = () => {
    setForm({
      name: "",
      price: ""
    });
    setEdit(false);
    setEditingId(null); // ← Clear the editing ID
  };

  const handleUpdate = () => { // ← Removed id parameter
    if (!form.name.trim() || !form.price.trim()) {
      alert('Please fill in both name and price.');
      return;
    }
    const priceNum = parseFloat(form.price);
    if (isNaN(priceNum) || priceNum < 0) {
      alert('Price must be a positive number.');
      return;
    }
    // update the item in the list using editingId
    setData(data.map(item =>
      item.id === editingId // ← Compare with stored editingId
        ? { ...item, name: form.name.trim(), price: priceNum }
        : item
    ));
    resetForm();
  };

  return (
    <>
      <div>
        <input 
          type="text" 
          placeholder="Name" 
          value={form.name} 
          onChange={(e) => setForm({...form, name: e.target.value})}
        />
        <input 
          type="text" 
          placeholder="Price" 
          value={form.price} 
          onChange={(e) => setForm({...form, price: e.target.value})}
        />
        {edit ? 
          (<div>
            <button onClick={handleUpdate}>Update</button> {/* ← No parameters */}
            <button onClick={() => setEdit(false)}>Cancel</button> 
          </div>) :
          (<button onClick={addItem}>Add</button>)
        }

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>${item.price.toFixed(2)}</td>
                <td className="text-center">
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => handleEdit(item.id)}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(item.id)}
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default App;