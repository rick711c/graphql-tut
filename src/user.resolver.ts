import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { User } from './user.model';
import { CreateUserInput } from './create-user.dto';
import { UserService } from './user.service';

@Resolver()
export class UserResolver {
  constructor(private service: UserService) {}
  @Mutation(() => User, { name: 'signup' })
  createUser(@Args('data') data: CreateUserInput) {
    return this.service.signin(data);
  }

  @Query(() => User)
  getUserByEmail(@Args('email') email: string) {
    return this.service.getUserByEmail(email);
  }
}
