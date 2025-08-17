import Hospital from '../models/hospitalmodel.js';
import { ErrorHandler } from '../utils/errorHandler.js';

export class HospitalService {
  static async createHospital(hospitalData) {
    try {
      // Check if hospital with same email already exists
      const existingHospital = await Hospital.findOne({ email: hospitalData.email });
      if (existingHospital) {
        throw new ErrorHandler('Hospital with this email already exists', 400);
      }

      // Validate capacity
      if (hospitalData.capacity?.availableBeds > hospitalData.capacity?.totalBeds) {
        throw new ErrorHandler('Available beds cannot exceed total beds', 400);
      }

      const hospital = await Hospital.create(hospitalData);
      return hospital;
    } catch (error) {
      if (error.code === 11000) {
        throw new ErrorHandler('Hospital with this name/email already exists', 400);
      }
      throw error;
    }
  }

  static async getHospitalById(hospitalId) {
    const hospital = await Hospital.findById(hospitalId)
      .populate('managers', 'name email role')
      .populate('departments');

    if (!hospital) {
      throw new ErrorHandler('Hospital not found', 404);
    }
    return hospital;
  }

  static async getAllHospitals(query = {}) {
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 10;
    const skip = (page - 1) * limit;

    // Build filter object
    const filter = {};
    if (query.status) filter.status = query.status;
    if (query.hasAvailableBeds === 'true') {
      filter['capacity.availableBeds'] = { $gt: 0 };
    }
    if (query.search) {
      filter.$or = [
        { name: { $regex: query.search, $options: 'i' } },
        { address: { $regex: query.search, $options: 'i' } }
      ];
    }

    // Build sort object
    let sort = {};
    if (query.sortBy) {
      const sortOrder = query.sortOrder === 'desc' ? -1 : 1;
      sort[query.sortBy] = sortOrder;
    } else {
      sort = { createdAt: -1 };
    }

    const [hospitals, total] = await Promise.all([
      Hospital.find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .populate('managers', 'name email')
        .populate('departments', 'name'),
      Hospital.countDocuments(filter)
    ]);

    return {
      hospitals,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    };
  }

  static async updateHospital(hospitalId, updates) {
    const hospital = await Hospital.findByIdAndUpdate(
      hospitalId,
      { $set: updates },
      { new: true, runValidators: true }
    ).populate('managers', 'name email');

    if (!hospital) {
      throw new ErrorHandler('Hospital not found', 404);
    }

    return hospital;
  }

  static async deleteHospital(hospitalId) {
    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      throw new ErrorHandler('Hospital not found', 404);
    }

    // TODO: Add cleanup logic for related resources
    // - Remove hospital reference from users
    // - Archive or delete related departments
    // - Handle patient transfers if any

    await hospital.deleteOne();
    return { message: 'Hospital deleted successfully' };
  }

  static async getHospitalsByStatus(status) {
    return await Hospital.find({ status })
      .populate('managers', 'name email')
      .populate('departments', 'name');
  }

  static async manageHospitalStaff(hospitalId, { userId, action, role }) {
    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      throw new ErrorHandler('Hospital not found', 404);
    }

    switch (action) {
      case 'addManager':
        if (hospital.managers.includes(userId)) {
          throw new ErrorHandler('Manager already assigned to this hospital', 400);
        }
        hospital.managers.push(userId);
        break;

      case 'removeManager':
        if (!hospital.managers.includes(userId)) {
          throw new ErrorHandler('Manager not assigned to this hospital', 400);
        }
        hospital.managers = hospital.managers.filter(id => !id.equals(userId));
        break;

      default:
        throw new ErrorHandler('Invalid action', 400);
    }

    await hospital.save();
    return hospital;
  }

  static async updateHospitalCapacity(hospitalId, { totalBeds, availableBeds }) {
    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      throw new ErrorHandler('Hospital not found', 404);
    }

    if (availableBeds > totalBeds) {
      throw new ErrorHandler('Available beds cannot exceed total beds', 400);
    }

    hospital.capacity = {
      totalBeds: totalBeds || hospital.capacity.totalBeds,
      availableBeds: availableBeds ?? hospital.capacity.availableBeds
    };

    await hospital.save();
    return hospital;
  }

  static async findNearbyHospitals(coordinates, maxDistance = 10000) {
    return Hospital.find({
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: coordinates
          },
          $maxDistance: maxDistance // in meters
        }
      },
      status: 'Active'
    }).select('name address location capacity');
  }

  static async getHospitalStatistics(hospitalId) {
    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      throw new ErrorHandler('Hospital not found', 404);
    }

    const stats = {
      occupancyRate: ((hospital.capacity.totalBeds - hospital.capacity.availableBeds) / 
                      hospital.capacity.totalBeds * 100).toFixed(2),
      capacity: hospital.capacity,
      departmentsCount: hospital.departments.length,
      managersCount: hospital.managers.length,
      status: hospital.status,
      metadata: hospital.metadata
    };

    // Add more statistical calculations here as needed

    return stats;
  }
} 