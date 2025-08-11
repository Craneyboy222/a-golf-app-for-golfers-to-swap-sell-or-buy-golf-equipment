import { Queue, Worker, QueueScheduler } from 'bullmq';

const connection = { host: 'localhost', port: 6379 };

export const createQueue = (queueName: string) => {
  const queue = new Queue(queueName, { connection });
  new QueueScheduler(queueName, { connection });
  return queue;
};

export const createWorker = (queueName: string, processor: any) => {
  const worker = new Worker(queueName, processor, { connection });
  worker.on('failed', (job, err) => {
    console.error(`Job failed: ${job.id}`, err);
  });
  return worker;
};

console.log('Queue utility loaded');