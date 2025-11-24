import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProduct= createAsyncThunk("products", async ()=>{
   const respo=await fetch("https://dummyjson.com/products")
   const jsonRespo= await respo.json()
   return jsonRespo.products;
})

const initialState={
    items:[],
    status:undefined,
    error:null
}

const productSlice = createSlice({
    name:"productSlice",
    initialState,
    extraReducers: (builder)=>{
        
        builder
        .addCase(fetchProduct.pending, (state) => {
            state.status = 'loading';
          })
        .addCase(fetchProduct.fulfilled,(state, action)=>{
            state.status="succeeded";
            state.items=action.payload;
        })
        .addCase(fetchProduct.rejected, (state, action) => {
            state.status = 'failed';
            state.error = action.error.message;
          });
    }
});

export default productSlice.reducer