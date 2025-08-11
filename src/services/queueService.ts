import Queue from 'bull';
import logger from '../utils/logger';

const jobQueue = new Queue('jobQueue', 'redis://127.0.0.1:6379');

// Job processing queue
jobQueue.process(async (job) => {
  try {
    logger.info(`Processing job ${job.id} with data: ${JSON.stringify(job.data)}`);
    // Add job logic here
  } catch (error) {
    logger.error(`Job processing error: ${error.message}`);
  }
});

export const addJobToQueue = async (data: any) => {
  try {
    await jobQueue.add(data);
  } catch (error) {
    console.error('Add job to queue error:', error);
  }
};