import { EventEmitter } from 'events';

export class NotificationService extends EventEmitter {
  constructor() {
    super();
  }

  notifyUser(userId: number, message: string) {
    try {
      // Real-time notification logic goes here (e.g., WebSocket, push notifications)
      this.emit('notification', { userId, message });
    } catch (error) {
      console.error('Error sending notification:', error);
      throw new Error('Notification failed');
    }
  }
}