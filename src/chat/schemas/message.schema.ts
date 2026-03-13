import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Message extends Document {

  @Prop()
  sender: string;

  @Prop()
  content: string;

  @Prop()
  room: string;

  @Prop({ default: Date.now })
  createdAt: Date;

}

export const MessageSchema = SchemaFactory.createForClass(Message);
