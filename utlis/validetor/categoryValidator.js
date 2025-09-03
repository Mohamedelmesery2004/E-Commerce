const {check}=require("express-validator");
const validator = require("../../middlewares/validaterMiddleware")
const categoryIdValidator = [
    check('id').isMongoId().withMessage("invalid id"),
    validator
]

const createCategoryValidator = [
    check("name")
    .notEmpty()
    .withMessage("the name is required")
    .isLength({min : 3})
    .withMessage("the length must be greater than 3")
    .isLength({max:50})
    .withMessage("the max is 50"), validator
];

const updateCategoryValidetor = [
    check('id').isMongoId().withMessage("invalid id"),
    validator
]

const deleteCategoryValidator = 
[
    check('id').isMongoId().withMessage("invalid id"),
    validator
]
module.exports = {
    categoryIdValidator , createCategoryValidator ,updateCategoryValidetor,deleteCategoryValidator
};