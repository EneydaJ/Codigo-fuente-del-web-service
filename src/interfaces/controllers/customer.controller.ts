export class CustomerController {
    constructor(
        private readonly createUseCase: any,
        private readonly getAllUseCase: any,
        private readonly getByIdUseCase: any,
        private readonly updateUseCase: any,
        private readonly deleteUseCase: any
    ) {}

    async getAll() {
        return await this.getAllUseCase.execute();
    }

    async getById(id: string) {
        return await this.getByIdUseCase.execute(id);
    }

    async create(body: any) {
        return await this.createUseCase.execute(body);
    }

    async update(id: string, body: any) {
        return await this.updateUseCase.execute(id, body);
    }

    async delete(id: string) {
        return await this.deleteUseCase.execute(id);
    }
}