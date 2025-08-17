import ICU from '../models/icuModel.js';
import Hospital from '../models/hospitalmodel.js';

export class ICUService {
  static async createICU(icuData) {
    const {
      hospital,
      specialization,
      fees,
      status
    } = icuData;

    // Verify hospital exists
    const hospitalExists = await Hospital.findById(hospital);
    if (!hospitalExists) {
      throw new Error('Hospital not found');
    }

    const icu = await ICU.create({
      hospital,
      specialization,
      fees,
      status
    });

    return icu;
  }

  static async getICUById(icuId) {
    const icu = await ICU.findById(icuId).populate('hospital', 'name address');
    if (!icu) {
      throw new Error('ICU not found');
    }
    return icu;
  }

  static async getAllICUs() {
    return await ICU.find().populate('hospital', 'name address');
  }

  static async getICUsByHospital(hospitalId) {
    return await ICU.find({ hospital: hospitalId }).populate('hospital', 'name address');
  }

  static async getICUsByStatus(status) {
    return await ICU.find({ status }).populate('hospital', 'name address');
  }

  static async updateICU(icuId, updates) {
    const icu = await ICU.findByIdAndUpdate(icuId, updates, {
      new: true,
      runValidators: true,
    });
    if (!icu) {
      throw new Error('ICU not found');
    }
    return icu;
  }

  static async deleteICU(icuId) {
    const icu = await ICU.findByIdAndDelete(icuId);
    if (!icu) {
      throw new Error('ICU not found');
    }
    return icu;
  }

  static async reserveICU(icuId, userId) {
    const icu = await ICU.findById(icuId);
    if (!icu) {
      throw new Error('ICU not found');
    }

    if (icu.isReserved) {
      throw new Error('ICU is already reserved');
    }

    if (icu.status !== 'Available') {
      throw new Error('ICU is not available for reservation');
    }

    icu.isReserved = true;
    icu.reservedBy = userId;
    icu.status = 'Occupied';
    await icu.save();

    return icu;
  }

  static async releaseICU(icuId) {
    const icu = await ICU.findById(icuId);
    if (!icu) {
      throw new Error('ICU not found');
    }

    icu.isReserved = false;
    icu.reservedBy = null;
    icu.status = 'To Be Cleaned';
    await icu.save();

    return icu;
  }

  static async getAvailableICUs() {
    return await ICU.find({ 
      status: 'Available', 
      isReserved: false 
    }).populate('hospital', 'name address');
  }
} 