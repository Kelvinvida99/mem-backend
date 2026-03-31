import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { join } from 'path/win32';
import { UsersModule } from './users/users.module';
import { GetDataModule } from './get-data/get-data.module';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
    driver: ApolloDriver,
    // debug: false,
    playground: false,
    autoSchemaFile: join( process.cwd(), 'src/schema.gql'),
    plugins: [
     ApolloServerPluginLandingPageLocalDefault(),
   ]
    }),
    UsersModule,
    GetDataModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
