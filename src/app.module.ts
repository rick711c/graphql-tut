import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { GraphQLModule } from '@nestjs/graphql';
import { join } from 'path';
import { UserResolver } from './user.resolver';
import { UserService } from './user.service';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      playground: true,
      autoSchemaFile: join(process.cwd(), 'src/graphql/schema.graphql'),
      definitions: {
        path: join(process.cwd(), 'src/graphql/types.ts'),
        outputAs: 'interface',
      },
      debug: false,
      includeStacktraceInErrorResponses: false,
      formatError: (error) => {
        console.log(error);
        return {
          message: error.message,
          extensions: {
            code: error.extensions?.code ?? 400,
          },
        };
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppService, UserResolver, UserService],
})
export class AppModule {}
