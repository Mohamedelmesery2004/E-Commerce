const { check } = require("express-validator");
const validator = require("../../middlewares/validaterMiddleware");

exports.createProductValidator = [
  check("title")
    .notEmpty()
    .withMessage("title is required")
    .isLength({ min: 3 })
    .withMessage("title is too short"),
  check("description")
    .notEmpty()
    .withMessage("description is required")
    .isLength({ min: 3 })
    .withMessage("title is too short")
    .isLength({ max: 3200 })
    .withMessage("description too long"),
  check("quantity")
    .notEmpty()
    .withMessage("quantity is required")
    .isNumeric()
    .withMessage("quantity must be numeric"),
  check("sold").optional().isNumeric().withMessage("sold must be numeric"),
  check("price")
    .notEmpty()
    .withMessage("price is required")
    .isNumeric()
    .withMessage("price must be numeric")
    .isLength({ max: 20 })
    .withMessage("description too long"),
  check("priceAfterDiscount")
    .optional()
    .isNumeric()
    .withMessage("priceAfterDiscount must be number")
    .toFloat()
    .custom((value, { req }) => {
      if (req.body.price <= value) {
        throw new Error("priceAfterDiscount must be lower than value");
      }
      return true;
    }),
  check("colors").optional().isArray().withMessage("colors must be array"),
  check("image").optional().isArray().withMessage("image must be array"),
  check("imageCover").notEmpty().withMessage("cover must be a string"),
  check("category")
    .notEmpty()
    .withMessage("product must belong to category")
    .isMongoId()
    .withMessage("invalid ID formate"),
  check("subcategory").optional().isMongoId().withMessage("invalid ID formate"),
  check("brand").optional().isMongoId().withMessage("invalid ID formate"),
  check("ratingAvg")
    .isNumeric()
    .withMessage("ratingAvg must be numeric")
    .isLength({ min: 1 })
    .withMessage("the min is 1")
    .isLength({ max: 5 })
    .withMessage("the max is 5"),
  check("ratingQuantity")
    .isNumeric()
    .withMessage("ratingQuantity must be a numeric"),validator
];

exports.updateProductValidator = [
  check("id").isMongoId().withMessage("Invalid Id"),validator
]

exports.deleteProductValidator = [
  check("id").isMongoId().withMessage("Invalid Id"),validator
]

exports.getProductValidator = [
  check("id").isMongoId().withMessage("Invalid Id"),validator
]