import { statusCodes } from "../helpers/userHelper.js";
export const getAllProducts = (req, res, next) => {
  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 25000 }
  ];
  const {id} = req.params
  console.log(id)
  const status = statusCodes.find((item)=> item.code === 200)
  res.status(status.code).json(products);
};
