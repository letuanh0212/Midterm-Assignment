import Product from "../models/productModels.js";

// CREATE
export const createProductService = async (data) => {
  try {
    return await Product.create(data);
  } catch (error) {
    throw new Error(error.message);
  }
};

// GET ALL
export const getAllProductsService = async () => {
  try {
    return await Product.find();
  } catch (error) {
    throw new Error(error.message);
  }
};

// GET BY ID
export const getProductByIdService = async (id) => {
  try {
    return await Product.findById(id);
  } catch (error) {
    throw new Error(error.message);
  }
};

// UPDATE
export const updateProductService = async (id, data) => {
  try {
    return await Product.findByIdAndUpdate(id, data, { new: true });
  } catch (error) {
    throw new Error(error.message);
  }
};

// DELETE
export const deleteProductService = async (id) => {
  try {
    return await Product.findByIdAndDelete(id);
  } catch (error) {
    throw new Error(error.message);
  }
};