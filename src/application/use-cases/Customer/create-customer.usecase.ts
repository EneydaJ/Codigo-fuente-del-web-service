import type { CustomerRepository } from "../../../domain/repositories/Customer.Repository";
import type { Customer } from "../../../domain/entities/Customer.entity";

export class CreateCustomerUseCase {
    constructor(private repository: CustomerRepository) {}

    async execute(customer: Customer) {
        // 🧠 lógica de negocio básica
        if (!customer.name) {
            throw new Error("Customer name is required");
        }

        if (!customer.email) {
            throw new Error("Customer email is required");
        }

        // podrías validar formato emil aquí

        return this.repository.create(customer);
    }
}
