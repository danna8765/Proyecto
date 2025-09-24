import { Controller, Get } from '@nestjs/common';

@Controller('cars')
export class CarsController {
  @Get()
  findAll() {
    return [
      { id: 1, brand: 'Toyota', model: 'Corolla', year: 2020 },
      { id: 2, brand: 'Honda', model: 'Civic', year: 2021 },
      { id: 3, brand: 'Ford', model: 'Focus', year: 2019 },
    ];
  }
}
