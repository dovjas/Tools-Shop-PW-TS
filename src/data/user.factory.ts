import type { User } from '../types/user';
import { faker } from '@faker-js/faker';

export function createUser(overrides: Partial<User> = {}): User {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    dateOfBirth: faker.date
      .birthdate({ mode: 'age', min: 18, max: 65 })
      .toISOString()
      .slice(0, 10),
    country: 'LT',
    postalCode: faker.string.numeric(5),
    houseNumber: String(faker.number.int({ min: 1, max: 200 })),
    street: faker.location.street(),
    city: faker.location.city(),
    state: faker.location.state(),
    phone: faker.string.numeric(9),
    email: `qa.${crypto.randomUUID()}@example.net`,
    password: `${faker.internet.password({ length: 10 })}Aa1!`,
    ...overrides,
  };
}

