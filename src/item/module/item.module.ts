/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { ItemController } from '../controller/item.controller';
import { ItemService } from '../service/item.service';
import { itemProvider } from '../provider/item.provider';
import { MulterModule } from "@nestjs/platform-express";
import * as path from "path";
import { DatabaseModule } from 'src/database/module/database.module';
import { ItemPriceController } from 'src/itemprice/controller/itemPrice.controller';
import { itempriceProvider } from 'src/itemprice/provider/itemPrice.provider';
import { ItemPriceService } from 'src/itemprice/service/itemPrice.services';

@Module({
  imports: [ MulterModule.register({
    dest: path.join(__dirname, "..", "..", "uploads/pricepic"),

    fileFilter: async function (req, file, cb) {

      const filetypes = /jpeg|jpg|png|gif/;
      const extname = filetypes.test(
        path.extname(file.originalname).toLowerCase()
      );
      const mimetype = filetypes.test(file.mimetype);
      
      if (mimetype && extname) {
        return cb(null, true);
      } else {
        cb(new Error("Please upload a file is image(PNG or JPEG)"), false);
      }
    },
  }),DatabaseModule],
  controllers: [ItemController,ItemPriceController],
  providers: [...itemProvider,...itempriceProvider,ItemService,ItemPriceService],
  

})
export class ItemModule {}
