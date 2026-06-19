const TaskModel = require('./models/taskModel');

const runTest = async () => {
  try {
    console.log('Testing TaskModel.getStats for user role=user, id=2...');
    const stats = await TaskModel.getStats({ id: 2, role: 'user' });
    console.log('Stats loaded successfully:', stats);
  } catch (err) {
    console.error('Error in getStats:', err);
  }

  try {
    console.log('\nTesting TaskModel.findAll for user role=user, id=2...');
    const tasks = await TaskModel.findAll({
      user: { id: 2, role: 'user' },
      limit: 10,
      offset: 0
    });
    console.log('Tasks loaded successfully:', tasks.length, 'tasks found');
  } catch (err) {
    console.error('Error in findAll:', err);
  }

  process.exit(0);
};

runTest();
