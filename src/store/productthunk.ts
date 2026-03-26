import { createAsyncThunk } from "@reduxjs/toolkit";

export const productslist = createAsyncThunk(
  "products/productslist",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("https://fakestoreapi.com/products");

      const data = await response.json();

    //   console.log("data", data);

      return data; 
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);