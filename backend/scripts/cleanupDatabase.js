import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { DatabaseCleanup } from '../utils/databaseCleanup.js';

dotenv.config();

const runCleanup = async () => {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to database successfully.');

    console.log('Starting database cleanup process...');
    const results = await DatabaseCleanup.runCompleteCleanup();
    
    console.log('\n=== CLEANUP RESULTS ===');
    console.log(`Duplicate users removed: ${results.duplicateUsersRemoved}`);
    console.log(`Duplicate hospitals removed: ${results.duplicateHospitalsRemoved}`);
    console.log(`Integrity issues found: ${results.integrityIssues.length}`);
    
    if (results.integrityIssues.length > 0) {
      console.log('\nIntegrity Issues:');
      results.integrityIssues.forEach(issue => console.log(`- ${issue}`));
    }

    console.log('\nDatabase cleanup completed successfully!');
  } catch (error) {
    console.error('Error during cleanup:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from database.');
    process.exit(0);
  }
};

// Run the cleanup if this script is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runCleanup();
}

export default runCleanup; 