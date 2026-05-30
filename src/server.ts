import { Elysia } from "elysia";

// --- PRODUCTOS ---
import { productRoutes } from "./interfaces/routes/product.routes";
import { ProductController } from "./interfaces/controllers/product.controller";
import { ProductRepositoryImpl } from "./infrastructure/repositories/product.repository.impl";
import { GetAllProductsUseCase } from "./application/use-cases/product/get-all-products.usecase";
import { GetProductByCodeUseCase } from "./application/use-cases/product/get-product-by-code.usecase";
import { CreateProductUseCase } from "./application/use-cases/product/create-product.usecase";
import { UpdateProductUseCase } from "./application/use-cases/product/update-product.usecase";
import { DeleteProductUseCase } from "./application/use-cases/product/delete-product.usecase";

// --- CUSTOMERS ---
import { customerRoutes } from "./interfaces/routes/customer.routes";
import { CustomerController } from "./interfaces/controllers/customer.controller";
import { CustomerRepositoryImpl } from "./infrastructure/repositories/customer.repository.impl";
import { CreateCustomerUseCase } from "./application/use-cases/Customer/create-customer.usecase";
import { GetCustomersUseCase } from "./application/use-cases/Customer/get-customers.usecase";
import { GetCustomerByIdUseCase } from "./application/use-cases/Customer/get-customer-by-id.usecase";
import { UpdateCustomerUseCase } from "./application/use-cases/Customer/update-customer.usecase";
import { DeleteCustomerUseCase } from "./application/use-cases/Customer/delete-customer.usecase";

import { cors } from "@elysiajs/cors"; // 🔹 Importación del plugin de CORS

const server = new Elysia();

// Propósito: Habilita el middleware de CORS para permitir que el navegador web (Chrome) acepte el intercambio de datos desde el frontend.
server.use(cors()); 

// 🔹 1. Repositories
const productRepository = new ProductRepositoryImpl();
const customerRepository = new CustomerRepositoryImpl();

// 🔹 2. UseCases - Productos
const getAllProducts = new GetAllProductsUseCase(productRepository);
const getByCodeProduct = new GetProductByCodeUseCase(productRepository);
const createProduct = new CreateProductUseCase(productRepository);
const updateProduct = new UpdateProductUseCase(productRepository);
const deleteProduct = new DeleteProductUseCase(productRepository);

// 🔹 3. UseCases - Customers
const createCustomer = new CreateCustomerUseCase(customerRepository);
const getCustomers = new GetCustomersUseCase(customerRepository);
const getCustomerById = new GetCustomerByIdUseCase(customerRepository);
const updateCustomer = new UpdateCustomerUseCase(customerRepository);
const deleteCustomer = new DeleteCustomerUseCase(customerRepository);

// 🔹 4. Controllers
const productController = new ProductController(
    createProduct,
    getAllProducts,
    getByCodeProduct,
    updateProduct,
    deleteProduct
);

const customerController = new CustomerController(
    createCustomer,
    getCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
);

// 🔹 5. Routes Registration
server.use((app) => productRoutes(app, productController));
server.use((app) => customerRoutes(app, customerController));

// 🔹 6. Server Start
const PORT = 3000;
server.listen(PORT);

console.log(`🚀 Server running on http://localhost:${PORT}`);