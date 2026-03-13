import {
 WebSocketGateway,
 WebSocketServer,
 SubscribeMessage,
 MessageBody,
 ConnectedSocket
} from '@nestjs/websockets';

import { Server, Socket } from 'socket.io';

@WebSocketGateway({
 cors: {
   origin: '*'
 }
})
export class ChatGateway {

 @WebSocketServer()
 server: Server;

 handleConnection(client: Socket) {
   console.log("User connected:", client.id);
 }

 handleDisconnect(client: Socket) {
   console.log("User disconnected:", client.id);
 }

 @SubscribeMessage('message')
 handleMessage(
   @MessageBody() data: any,
   @ConnectedSocket() client: Socket
 ) {
   this.server.emit('message', data);
 }

}
