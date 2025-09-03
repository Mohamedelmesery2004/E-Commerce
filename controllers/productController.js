const slugify = require("slugify");
const brandModel = require("../models/brandModel");
const asyncHandler = require("express-async-handler");
const apiError = require("../middlewares/errorMiddleware");
//get all categories
const getBrandies = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const page = parseInt(req.query.page) || 1;
  const skip = (page - 1) * limit;

  const brands = await brandModel.find({}).limit(limit).skip(skip);
  res.status(200).json({ result: brands.length, page, brands });
});

//get single category
const getBrand = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const brand = await brandModel.findById(id);
  if (!brand) {
    // return res.status(404).json({ message: "brand not found" });
    return next(new apiError(`brand not found`, 404));
  }
  res.status(200).json(brand);
});

//Create Category
const createCategory = asyncHandler(async (req, res) => {
  const title = req.body.title;
  const category = await brandModel.findOne({ title: title });
  if (category) {
    return res.status(400).json({ message: "Category already exists" });
  }
  req.body.slug = slugify(req.body.title);
  const newCategory = await brandModel.create(req.body);
  res.status(201).json(newCategory);
});

//update Category
const updateBrand = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  req.body.slug = slugify(req.body.title);

  const updatedBrand = await brandModel.findByIdAndUpdate(id, req.body, {
    new: true,
  });

  if (!updatedBrand) {
    // return res.status(404).json({ message: "Category not found" });
    return next(new apiError(`Category not found`, 404));
  }

  res.status(200).json(updatedBrand);
});

//delete category

const deleteBrand = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const category = await brandModel.findByIdAndDelete(id);
  if (!category) {
    // res.status(404).json("ther are not item with this is id")
    return next(new apiError(`Category not found`, 404));
  }
  res.status(204).send();
});
module.exports = {
  createCategory,
  getBrandies,
  getBrand,
  updateBrand,
  deleteBrand,
};
