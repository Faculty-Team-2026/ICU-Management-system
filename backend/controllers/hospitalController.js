import { HospitalService } from '../services/hospitalService.js';
import { ErrorHandler } from '../utils/errorHandler.js';

// Wrapper for async functions
const asyncHandler = fn => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

export const createHospital = asyncHandler(async (req, res) => {
    const hospital = await HospitalService.createHospital(req.body);
    res.status(201).json({
        status: 'success',
        data: { hospital }
    });
});

export const getHospitals = asyncHandler(async (req, res) => {
    const result = await HospitalService.getAllHospitals(req.query);
    res.status(200).json({
        status: 'success',
        data: result
    });
});

export const getHospital = asyncHandler(async (req, res) => {
    const hospital = await HospitalService.getHospitalById(req.params.id);
    res.status(200).json({
        status: 'success',
        data: { hospital }
    });
});

export const updateHospital = asyncHandler(async (req, res) => {
    const hospital = await HospitalService.updateHospital(req.params.id, req.body);
    res.status(200).json({
        status: 'success',
        data: { hospital }
    });
});

export const deleteHospital = asyncHandler(async (req, res) => {
    await HospitalService.deleteHospital(req.params.id);
    res.status(204).json({
        status: 'success',
        data: null
    });
});

export const manageHospitalStaff = asyncHandler(async (req, res) => {
    const hospital = await HospitalService.manageHospitalStaff(req.params.id, req.body);
    res.status(200).json({
        status: 'success',
        data: { hospital }
    });
});

export const updateHospitalCapacity = asyncHandler(async (req, res) => {
    const hospital = await HospitalService.updateHospitalCapacity(req.params.id, req.body);
    res.status(200).json({
        status: 'success',
        data: { hospital }
    });
});

export const getHospitalStats = asyncHandler(async (req, res) => {
    const stats = await HospitalService.getHospitalStatistics(req.params.id);
    res.status(200).json({
        status: 'success',
        data: { stats }
    });
});

export const getNearbyHospitals = asyncHandler(async (req, res) => {
    const { lat, lng, distance } = req.query;
    
    if (!lat || !lng) {
        throw new ErrorHandler('Please provide latitude and longitude', 400);
    }

    const coordinates = [parseFloat(lng), parseFloat(lat)];
    const hospitals = await HospitalService.findNearbyHospitals(coordinates, parseFloat(distance));
    
    res.status(200).json({
        status: 'success',
        results: hospitals.length,
        data: { hospitals }
    });
});
