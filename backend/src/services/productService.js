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
export const getAllProductsService = async (search, category) => {
  try {
    let query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }
    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }
    return await Product.find(query);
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
//search products
export const searchProductsService = async (query) => {
  return await Product.find({
    $or: [
      { name: { $regex: query, $options: "i" } },
      { category: { $regex: query, $options: "i" } }
    ]
  }).limit(20);
};