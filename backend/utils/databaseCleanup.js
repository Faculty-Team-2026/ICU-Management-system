import User from '../models/userModel.js';
import Hospital from '../models/hospitalmodel.js';
import ICU from '../models/icuModel.js';

export class DatabaseCleanup {
  // Remove duplicate users based on userName and email
  static async removeDuplicateUsers() {
    try {
      console.log('Starting duplicate user cleanup...');
      
      // Find users with duplicate usernames
      const duplicateUsernames = await User.aggregate([
        {
          $group: {
            _id: '$userName',
            count: { $sum: 1 },
            docs: { $push: '$_id' }
          }
        },
        {
          $match: {
            count: { $gt: 1 }
          }
        }
      ]);

      // Find users with duplicate emails
      const duplicateEmails = await User.aggregate([
        {
          $match: { email: { $exists: true, $ne: null } }
        },
        {
          $group: {
            _id: '$email',
            count: { $sum: 1 },
            docs: { $push: '$_id' }
          }
        },
        {
          $match: {
            count: { $gt: 1 }
          }
        }
      ]);

      let removedCount = 0;

      // Remove duplicate usernames (keep the oldest)
      for (const duplicate of duplicateUsernames) {
        const docsToRemove = duplicate.docs.slice(1); // Keep first, remove rest
        await User.deleteMany({ _id: { $in: docsToRemove } });
        removedCount += docsToRemove.length;
        console.log(`Removed ${docsToRemove.length} duplicate users with username: ${duplicate._id}`);
      }

      // Remove duplicate emails (keep the oldest)
      for (const duplicate of duplicateEmails) {
        const docsToRemove = duplicate.docs.slice(1); // Keep first, remove rest
        await User.deleteMany({ _id: { $in: docsToRemove } });
        removedCount += docsToRemove.length;
        console.log(`Removed ${docsToRemove.length} duplicate users with email: ${duplicate._id}`);
      }

      console.log(`Duplicate user cleanup completed. Removed ${removedCount} duplicate records.`);
      return removedCount;
    } catch (error) {
      console.error('Error during duplicate user cleanup:', error);
      throw error;
    }
  }

  // Remove duplicate hospitals based on email
  static async removeDuplicateHospitals() {
    try {
      console.log('Starting duplicate hospital cleanup...');
      
      const duplicateEmails = await Hospital.aggregate([
        {
          $group: {
            _id: '$email',
            count: { $sum: 1 },
            docs: { $push: '$_id' }
          }
        },
        {
          $match: {
            count: { $gt: 1 }
          }
        }
      ]);

      let removedCount = 0;

      for (const duplicate of duplicateEmails) {
        const docsToRemove = duplicate.docs.slice(1); // Keep first, remove rest
        await Hospital.deleteMany({ _id: { $in: docsToRemove } });
        removedCount += docsToRemove.length;
        console.log(`Removed ${docsToRemove.length} duplicate hospitals with email: ${duplicate._id}`);
      }

      console.log(`Duplicate hospital cleanup completed. Removed ${removedCount} duplicate records.`);
      return removedCount;
    } catch (error) {
      console.error('Error during duplicate hospital cleanup:', error);
      throw error;
    }
  }

  // Add unique indexes to prevent future duplicates
  static async addUniqueIndexes() {
    try {
      console.log('Adding unique indexes...');

      // User collection indexes
      await User.collection.createIndex({ userName: 1 }, { unique: true });
      await User.collection.createIndex({ email: 1 }, { unique: true, sparse: true });

      // Hospital collection indexes
      await Hospital.collection.createIndex({ email: 1 }, { unique: true });

      // ICU collection indexes (if needed)
      await ICU.collection.createIndex({ hospital: 1, specialization: 1 }, { unique: false });

      console.log('Unique indexes added successfully.');
    } catch (error) {
      console.error('Error adding unique indexes:', error);
      throw error;
    }
  }

  // Validate data integrity
  static async validateDataIntegrity() {
    try {
      console.log('Starting data integrity validation...');
      
      const issues = [];

      // Check for orphaned ICUs (ICUs without valid hospital)
      const orphanedICUs = await ICU.aggregate([
        {
          $lookup: {
            from: 'hospitals',
            localField: 'hospital',
            foreignField: '_id',
            as: 'hospitalData'
          }
        },
        {
          $match: {
            hospitalData: { $size: 0 }
          }
        }
      ]);

      if (orphanedICUs.length > 0) {
        issues.push(`Found ${orphanedICUs.length} orphaned ICUs`);
      }

      // Check for users with invalid role assignments
      const invalidRoleUsers = await User.find({
        role: { $nin: ['Patient', 'Doctor', 'Admin', 'Manager', 'Nurse', 'Receptionist'] }
      });

      if (invalidRoleUsers.length > 0) {
        issues.push(`Found ${invalidRoleUsers.length} users with invalid roles`);
      }

      // Check for hospitals without valid managers
      const hospitalsWithoutManagers = await Hospital.aggregate([
        {
          $lookup: {
            from: 'users',
            localField: 'assignedManager',
            foreignField: '_id',
            as: 'managerData'
          }
        },
        {
          $match: {
            managerData: { $size: 0 },
            assignedManager: { $exists: true, $ne: null }
          }
        }
      ]);

      if (hospitalsWithoutManagers.length > 0) {
        issues.push(`Found ${hospitalsWithoutManagers.length} hospitals with invalid manager assignments`);
      }

      console.log('Data integrity validation completed.');
      if (issues.length > 0) {
        console.log('Issues found:', issues);
      } else {
        console.log('No data integrity issues found.');
      }

      return issues;
    } catch (error) {
      console.error('Error during data integrity validation:', error);
      throw error;
    }
  }

  // Run complete cleanup process
  static async runCompleteCleanup() {
    try {
      console.log('Starting complete database cleanup...');
      
      const results = {
        duplicateUsersRemoved: 0,
        duplicateHospitalsRemoved: 0,
        integrityIssues: []
      };

      // Remove duplicates
      results.duplicateUsersRemoved = await this.removeDuplicateUsers();
      results.duplicateHospitalsRemoved = await this.removeDuplicateHospitals();

      // Add indexes
      await this.addUniqueIndexes();

      // Validate integrity
      results.integrityIssues = await this.validateDataIntegrity();

      console.log('Complete database cleanup finished:', results);
      return results;
    } catch (error) {
      console.error('Error during complete cleanup:', error);
      throw error;
    }
  }
} 