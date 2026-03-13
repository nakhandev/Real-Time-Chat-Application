import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Room extends Document {

  @Prop()
  name: string;

  @Prop([String])
  members: string[];

}

export const RoomSchema = SchemaFactory.createForClass(Room);
