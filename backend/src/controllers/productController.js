import {
    createProductService,
    updateProductService,
    getProductByIdService,
    getAllProductsService,
    deleteProductService,

} from "../services/productService.js";

// CREATE
export const create = async (req, res) => {
  try {
    const product = await createProductService(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL
export const getAll = async (req, res) => {
  try {
    const { search, category } = req.query;
    const products = await getAllProductsService(search, category);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET BY ID
export const getById = async (req, res) => {
  try {
    const product = await getProductByIdService(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
export const update = async (req, res) => {
  try {
    const product = await updateProductService(req.params.id, req.body);

    if (!product) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
export const remove = async (req, res) => {
  try {
    const product = await deleteProductService(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};