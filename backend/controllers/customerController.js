import Customer from "../models/Customer.js";

export const getCustomers = async (req, res) => {
  const customers = await Customer.find();
  res.json(customers);
};
export const getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ msg: "Customer not found" });
    res.json(customer);
  } catch (error) {
    res.status(500).json({ msg: "Failed to fetch customer" });
  }
};
export const addCustomer = async (req, res) => {
  const newCustomer = new Customer(req.body);
  await newCustomer.save();
  res.json({ message: "Customer added" });
};


export const updateCustomer = async (req, res) => {
  await Customer.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Customer updated" });
};

export const deleteCustomer = async (req, res) => {
  await Customer.findByIdAndDelete(req.params.id);
  res.json({ message: "Customer deleted" });
};
