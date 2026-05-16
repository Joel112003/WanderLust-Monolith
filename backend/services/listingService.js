/**
 * services/listingService.js
 * All Listing database queries live here.
 * Controllers call these functions — no raw DB queries in controllers.
 */
const mongoose = require('mongoose');
const cloudinary = require('cloudinary').v2;
const Listing = require('../models/listing');
const Review  = require('../models/review');
const { geocodeLocation } = require('../common/utils/geocode');

// ─── Queries ────────────────────────────────────────────────────────────────

const getAllApproved = () =>
  Listing.find({ status: 'approved' }).sort({ createdAt: -1 }).lean();

const getById = (id) =>
  Listing.findById(id)
    .populate({ path: 'reviews', populate: { path: 'author', select: 'username phoneNumber email' } })
    .populate('owner', 'username email phoneNumber profilePic bio location languages responseRate responseTime totalGuests superHost preferredContact verified createdAt');

const getForEdit = (id) => Listing.findById(id).lean();

const getByOwner = (ownerId) =>
  Listing.find({ owner: ownerId })
    .select('title status views image rejectionReason price unavailableDates')
    .sort({ createdAt: -1 });

const searchApproved = (destination) => {
  const query = { status: 'approved' };
  if (destination) {
    query.$or = [
      { location: { $regex: destination, $options: 'i' } },
      { country:  { $regex: destination, $options: 'i' } },
    ];
  }
  return Listing.find(query).sort({ createdAt: -1 }).lean();
};

const incrementView = (id, clientIP) =>
  Listing.findByIdAndUpdate(id, {
    $inc: { views: 1 },
    $push: { uniqueViews: clientIP },
  });

const isUniqueViewer = (listing, clientIP) =>
  !listing.uniqueViews.includes(clientIP);

// ─── Mutations ──────────────────────────────────────────────────────────────

const create = async ({ body, file, userId }) => {
  const {
    title, description, price, country, location, category,
    guests, bedrooms, beds, baths, longitude, latitude,
    pricing, unavailableDates,
  } = body;

  let geometry = null;
  if (longitude && latitude) {
    geometry = { type: 'Point', coordinates: [parseFloat(longitude), parseFloat(latitude)] };
  } else {
    geometry = await geocodeLocation(location, country);
    if (!geometry) throw Object.assign(new Error('Could not determine location coordinates'), { status: 400 });
  }

  const listing = new Listing({
    title, description, price: Number(price), country, location, category,
    guests: Number(guests), bedrooms: Number(bedrooms), beds: Number(beds), baths: Number(baths),
    pricing: pricing ? JSON.parse(pricing) : {
      basePrice: Number(price), finalPrice: Number(price),
      platformFee: 0, taxAmount: 0, cleaningFee: 0, isAllInclusive: true,
    },
    unavailableDates: JSON.parse(unavailableDates || '[]'),
    image: { url: file.path, filename: file.filename },
    owner: userId,
    geometry,
    status: 'pending',
  });

  await listing.save();
  return listing;
};

const update = (id, data) =>
  Listing.findByIdAndUpdate(id, data, { new: true, runValidators: true });

const remove = async (id, userId, isAdmin) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const listing = await Listing.findById(id).populate('owner').session(session);
    if (!listing) throw Object.assign(new Error('Listing not found'), { status: 404 });

    const isOwner = listing.owner._id.toString() === userId.toString();
    if (!isOwner && !isAdmin) throw Object.assign(new Error('Unauthorized'), { status: 403 });

    if (listing.image?.filename) {
      try { await cloudinary.uploader.destroy(listing.image.filename, { resource_type: 'image', invalidate: true }); }
      catch { /* non-fatal */ }
    }

    if (listing.reviews?.length > 0)
      await Review.deleteMany({ _id: { $in: listing.reviews } }).session(session);

    await Listing.findByIdAndDelete(id).session(session);
    await session.commitTransaction();
    session.endSession();
    return listing;
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    throw err;
  }
};

module.exports = {
  getAllApproved,
  getById,
  getForEdit,
  getByOwner,
  searchApproved,
  incrementView,
  isUniqueViewer,
  create,
  update,
  remove,
};
