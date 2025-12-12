import React, {useState} from "react";
import axios from "axios";

const API_URL = "https://api.escuelajs.co/api/v1";

const CreateProduct = ({title}) => {
    const [productName, setProductName] = useState("");
    const [price, setPrice] = useState(0);
    const [description, setDescription] = useState(0);
    const [productImage, setProductImage] = useState(null);
    const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    const payload = {
      title: productName,
      price: 10,
      description: description,
      categoryId: 1,
    };
    axios.post(`${API_URL}/products`, payload, {
        headers: {
          'Content-Type': 'application/json',
        },
      })
      .then((response) => {
        console.log("Product created successfully:", response.data);
      })
      .catch((error) => {
        console.error("Error creating product:", error);
      });
  };

  return (
    <div> 
        <h1>Create Product Page {title}</h1>
        <label htmlFor="Product_Name">Product Name:</label>
        <input
        value={productName}
        onChange={(event) => setProductName(event.target.value)}
        type="text" placeholder="Product Name" />
        <br />
        <label htmlFor="Price">Price:</label>
        <input 
        value={price}
        onChange={(event) => setPrice(event.target.value)}
        type="number" placeholder="Price" />
        <br />
        <label htmlFor="Description">Description:</label>
        <textarea
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        rows={5} placeholder="Description" />
        <br />

        <label htmlFor="Product_Image">Product Image:</label>
        <input 
        multiple={false}
        onChange={(event) => setProductImage(event.target.files[0])}
        type="file" accept=".png, .jpg, .jpeg" />
        <br />

        <button onClick={handleSubmit}>Create Product</button>

        {submitted && (
          <div style={{ marginTop: 20, padding: 10, border: "1px solid #ccc", borderRadius: 4 }}>
            <h3>Submitted Values:</h3>
            <p><strong>Product Name:</strong> {productName}</p>
            <p><strong>Price:</strong> {price}</p>
            <p><strong>Description:</strong> {description}</p>
            <p><strong>Product Image:</strong> {productImage ? productImage.name : "No image selected"}</p>
            <p>
                {productImage && (
                    <img 
                    src={URL.createObjectURL(productImage)}
                    alt="Product"
                    style={{ width: 100, height: 100, objectFit: "cover", marginTop: 10 }}
                    />
                )}
            </p>
          </div>
        )}
    </div>
    );
};
export default CreateProduct;