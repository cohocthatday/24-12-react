import React, { useEffect, useState } from "react";
import "./styles.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, Typography, Grid } from "@mui/material";



function DashboardPage() {
  const navigate = useNavigate();
  const [tabActive, setTabActive] = useState("user");
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);

  // useState, useEffect, useParams, useNavigate

  const getProducts = async () => {
    // Call API get products
    setLoading(true);
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      console.log(response, "products");
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log("error", error);
    }
  };

  const getUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get("https://fakestoreapi.com/users");
      console.log(response, "users");
      setUsers(response.data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.log("error", error);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  useEffect(() => {
    getUsers();
    getProducts();
  }, []);


  return (
    <div className="dashboard-page">
      <div className="header">
        
        <ul className="navbar">
          <li onClick={() => setTabActive("user")}>Quản lý người dùng</li>
          <li onClick={() => setTabActive("product")}>Quản lý sản phẩm</li>
          <button onClick={handleLogout}>Logout</button>
        </ul>
      </div>
      <div className="content">
        {loading ? (
          <p>Loading</p>
        ) : (
          <>
            {tabActive === "user" && (
              <Grid container spacing={2}>
                {users.map((user) => (
                  <Grid item xs={12} md={4} key={user.id}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6">ID: {user.id}</Typography>
                        <Typography>Email: {user.email}</Typography>
                        <Typography>Username: {user.username}</Typography>
                        <Typography>Password: {user.password}</Typography>

                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
            {tabActive === "product" && (
              <Grid container spacing={2}>
                {products.map((product) => (
                  <Grid item xs={12} md={4} key={product.id}>
                    <Card>
                      <CardContent>
                        <img src={product.image} alt={product.title} />
                        <Typography variant="h6">{product.title}</Typography>
                        <Typography>Price: {product.price}</Typography>
                        <Typography>Category: {product.category}</Typography>
                        <Typography>Description: {product.description}</Typography>

                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;
