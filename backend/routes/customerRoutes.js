import express from "express";
import {
  getCustomers,
  getCustomerById,  // ✅ import the new controller
  addCustomer,
  updateCustomer,
  deleteCustomer,
} from "../controllers/customerController.js";

const router = express.Router();

// Get all customers
router.get("/", getCustomers);

// Get a single customer by ID ✅
router.get("/:id", getCustomerById);

// Add a new customer
router.post("/", addCustomer);

// Update a customer by ID
router.put("/:id", updateCustomer);

// Delete a customer by ID
router.delete("/:id", deleteCustomer);

export default router;
