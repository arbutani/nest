/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { moduleList } from './moduleList';
import { ServeStaticModule } from '@nestjs/serve-static';
import * as path from "path";


@Module({
  imports: [ServeStaticModule.forRootAsync({
    useFactory: () => {
      const pricepic = path.join(__dirname, '..',  'uploads/pricepic');
    
      return [
        {
          rootPath: pricepic,
          serveRoot: '/public/pricepic',
        },
        
      ];
    },
  }), ...moduleList],
  controllers: [],
  providers: [],
})
export class AppModule {}
