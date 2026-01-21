import { useState } from "react";

const TokenFormModal = ({ service, onSubmit, onClose }) => {
  const [purpose, setPurpose] = useState("");
  const [notes, setNotes] = useState("");

  const submit = () => {
    console.log("SUBMIT CLICKED");
    console.log("Purpose:", purpose);
    console.log("Notes:", notes);

    if (!purpose) {
      alert("Purpose is required");
      return;
    }

    onSubmit({ purpose, notes });
  };


  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">
          Apply Token – {service.name}
        </h2>

        <label className="block text-sm font-medium mb-1">
          Purpose *
        </label>
        <input
          className="w-full border p-2 rounded mb-4"
          placeholder="Eg: Account opening"
          onChange={(e) => setPurpose(e.target.value)}
        />

        <label className="block text-sm font-medium mb-1">
          Notes (optional)
        </label>
        <textarea
          className="w-full border p-2 rounded mb-4"
          rows="3"
          onChange={(e) => setNotes(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="px-4 py-2 bg-indigo-600 text-white rounded"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default TokenFormModal;
