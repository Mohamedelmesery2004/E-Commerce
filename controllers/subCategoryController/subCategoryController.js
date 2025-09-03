const slugify = require("slugify");
const SubCategoryModel = require("../../models/subCategoryModel");
const asyncHandler = require("express-async-handler");
const apiError = require("../../utlis/apiError");

exports.setCategoryId = (req,res,next)=>
{
  if(!req.body.category)  req.body.category = req.params.categoryId;
  next();
}

// take care by using req
exports.createFileObj = (req,res,next)=>
{
  let filteration ={};
  if(req.params.categoryId) filteration ={category:req.params.categoryId}
  req.filteration = filteration
  next();
}

//get all categories
exports.getSubCategories = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const page = parseInt(req.query.page) || 1;
  const skip = (page - 1) * limit;
  console.log(req.params.categoryId)

  const categories = await SubCategoryModel.find(req.filteration)
    .limit(limit)
    .skip(skip)
    .populate({ path: "category", select: "name -_id" });
  res.status(200).json({ result: categories.length, page, categories });
});


//get single category
exports.getSubCategory = asyncHandler(async (req, res, next) => {
  if(!req.params.category) req.params.category = req.params.categoryid;
  const id = req.params.id;
  const category = await SubCategoryModel.findById(id);
  if (!category) {
    // return res.status(404).json({ message: "Category not found" });
    return next(new apiError(`Category not found`, 404));
  }
  res.status(200).json(category);
});

exports.createSubCategory = asyncHandler(async (req, res) => {
  const { name, category } = req.body;

  const existCategory = await SubCategoryModel.findOne({ name });
  if (existCategory) {
    return res.status(400).json({ message: "Category already exists" });
  }

  const subCategory = await SubCategoryModel.create({
    name,
    slug: slugify(name),
    category,
  });

  res.status(201).json(subCategory);
});

//update Category
exports.updateSubCategory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { name } = req.body;

  const subCategory = await SubCategoryModel.findByIdAndUpdate(
    id,
    { name, slug: slugify(name) },
    { new: true }
  );

  if (!subCategory) {
    // return res.status(404).json({ message: "Category not found" });
    return next(new apiError(`Category not found`, 404));
  }

  res.status(200).json(subCategory);
});

//delete category

exports.deletesubCategory = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const subCategory = await SubCategoryModel.findByIdAndDelete(id);
  if (!subCategory) {
    // res.status(404).json("ther are not item with this is id")
    return next(new apiError(`subCategory not found`, 404));
  }
  res.status(204).send();
});
