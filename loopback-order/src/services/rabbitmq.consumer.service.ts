import {inject, lifeCycleObserver, LifeCycleObserver} from '@loopback/core';
import * as amqp from 'amqplib';

@lifeCycleObserver('consumer')
export class RabbitMQConsumerService implements LifeCycleObserver {
  constructor() {}

  async start() {
    await this.listenToQueue();
  }

  async listenToQueue() {
    try {
      // Connexion à RabbitMQ
      const connection = await amqp.connect('amqp://localhost');
      const channel = await connection.createChannel();

      // Déclarer une file d'attente
      const queue = 'inventory-delete-notifications';
      await channel.assertQueue(queue, {durable: false});

      console.log('En attente de notifications de suppression...');

      // Écouter les messages
      channel.consume(queue, msg => {
        if (msg) {
          const content = JSON.parse(msg.content.toString());
          console.log('Notification reçue :', content);

          // Traiter la suppression
          this.handleInventoryDelete(content.inventoryId);

          channel.ack(msg); // Confirmer la réception du message
        }
      });
    } catch (error) {
      console.error('Erreur :', error);
    }
  }

  private handleInventoryDelete(inventoryId: string | number) {
    // Logique pour gérer la suppression dans Order
    console.log(
      `L'élément avec l'ID ${inventoryId} a été supprimé dans Inventory.`,
    );
    // Exemple : Mettre à jour les commandes liées à cet inventaire
  }

  async stop() {
    // Nettoyage (optionnel)
  }
}