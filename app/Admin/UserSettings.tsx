import { useState } from "react";
import { Box, TextField, Button } from "@mui/material";
import { useUserContext } from "~/context";

export default function UserSettings() {
  const user = useUserContext();

  const [formData, setFormData] = useState({
    name: user?.name,
    email: user?.email,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    // Add form submission logic here
  };

  return (
    <div className="mx-auto w-10/12 bg-white p-6 border border-gray-300 rounded">
      <h1 className="text-xl font-semibold mb-4">User Settings</h1>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        <TextField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          fullWidth
        />
        <Button type="submit" variant="contained">
          Submit
        </Button>
      </Box>
    </div>
  );
}
