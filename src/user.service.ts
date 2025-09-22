import { Injectable } from '@nestjs/common';
import { CreateUserInput } from './create-user.dto';

@Injectable()
export class UserService {
  signin(data: CreateUserInput) {
    return {
      id: 'eeeb3eba-7047-41cc-9f86-fdd65b7be3e8',
      email: 'saikat0191045@gmail.com',
      password: '$2b$10$wz3Pefcg9CBlpjrKPzambO/FMML5vcQkjFdgA85lNLeHUxi5IDVym',
      fullname: 'saikat',
      createdAt: '2025-09-22T05:26:16.906Z',
      updatedAt: '2025-09-22T05:26:16.906Z',
    };
  }

  getUserByEmail( email: string) {
    return {
      id: 'eeeb3eba-7047-41cc-9f86-fdd65b7be3e8',
      email: 'saikat0191045@gmail.com',
      password: '$2b$10$wz3Pefcg9CBlpjrKPzambO/FMML5vcQkjFdgA85lNLeHUxi5IDVym',
      fullname: 'saikat',
      createdAt: '2025-09-22T05:26:16.906Z',
      updatedAt: '2025-09-22T05:26:16.906Z',
    };
  }
}
