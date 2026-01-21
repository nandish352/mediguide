import api from "../api";

export default function ImageUpload() {
  const upload = async e => {
    const form = new FormData();
    form.append("image", e.target.files[0]);
    await api.post("/upload", form);
    alert("Image uploaded");
  };

  return <input type="file" onChange={upload} />;
}
