import 'dotenv/config';
import amqp from 'amqplib';
import ApplicationsService from './ApplicationService.js';
import MailSender from './MailSender.js';
import Listener from './Listener.js';

const init = async () => {
  const applicationsService = new ApplicationsService();
  const mailSender = new MailSender();
  const listener = new Listener(applicationsService, mailSender);

  const connection = await amqp.connect({
    protocol: 'amqp',
    hostname: process.env.RABBITMQ_HOST || 'localhost',
    port: Number(process.env.RABBITMQ_PORT) || 5672,
    username: process.env.RABBITMQ_USER || 'guest',
    password: process.env.RABBITMQ_PASSWORD || 'guest',
  });

  const channel = await connection.createChannel();
  await channel.assertQueue('applications', {
    durable: true,
  });

  channel.consume('applications', listener.listen, { noAck: true });
  console.log('Consumer berjalan dan menunggu pesan di antrean "applications"...');
};

init();