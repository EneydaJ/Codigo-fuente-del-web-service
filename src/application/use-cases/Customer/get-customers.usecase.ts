import type { CustomerRepository } from "../../../domain/repositories/Customer.Repository";

export class GetCustomersUseCase {
    constructor(private repository: CustomerRepository) {}

    async execute() {
        return this.repository.findAll();
    }
}
