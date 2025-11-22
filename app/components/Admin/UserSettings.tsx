import { useState, type ChangeEvent, type FormEvent } from "react";
import { TextField, Button, Avatar } from "@mui/material";
import { useUserContext } from "~/context";
import { Form } from "react-router";
import { styled } from "@mui/material/styles";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import ProfilePhoto from "~/assets/profile-stock-photo.jpg";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

export default function UserSettings() {
  const user = useUserContext();

  const [formData, setFormData] = useState({
    name: user?.name,
    email: user?.email,
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log(formData);
    // Add form submission logic here
  };

  return (
    <div className="mx-auto w-10/12 bg-white p-6 border border-gray-200 rounded">
      <h1 className="text-xl font-semibold mb-4">Edit Profile</h1>
      <Form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Avatar alt="Profile Image" src={ProfilePhoto} />
            <Button component="label" startIcon={<CloudUploadIcon />}>
              Upload files
              <VisuallyHiddenInput
                type="file"
                onChange={(event) => console.log(event.target.files)}
                multiple
              />
            </Button>
          </div>
          <div className="flex flex-col md:flex-row gap-2">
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
          </div>
          <div className="flex items-center justify-end gap-4">
            <Button>Cancel</Button>
            <Button type="submit" variant="contained">
              Submit
            </Button>
          </div>
        </div>
      </Form>
    </div>
  );
}
