const Message = require('../models/Message');

const S = 'username email';
const L = 'title image location';

const create = async ({ senderId, recipientId, listingId, text }) => {
  const msg = new Message({ sender: senderId, recipient: recipientId, listing: listingId, message: text.trim() });
  await msg.save();
  await msg.populate([{ path: 'sender', select: S }, { path: 'recipient', select: S }, { path: 'listing', select: L }]);
  return msg;
};

const getByListing = (listingId, userId) =>
  Message.find({ listing: listingId, $or: [{ sender: userId }, { recipient: userId }] })
    .populate('sender', S).populate('recipient', S).populate('listing', L).sort({ createdAt: 1 });

const getConversations = (userId) =>
  Message.find({ $or: [{ sender: userId }, { recipient: userId }] })
    .populate('sender', S).populate('recipient', S).populate('listing', 'title image location owner').sort({ createdAt: -1 });

const markRead = (messageId, userId) =>
  Message.findOneAndUpdate({ _id: messageId, recipient: userId }, { isRead: true }, { new: true });

const markListingRead = (listingId, userId) =>
  Message.updateMany({ listing: listingId, recipient: userId, isRead: false }, { isRead: true });

const markConversationRead = (senderId, userId) =>
  Message.updateMany({ sender: senderId, recipient: userId, isRead: false }, { isRead: true });

const markBulkRead = (query) =>
  Message.updateMany(query, { isRead: true });

const remove = (messageId, senderId) =>
  Message.findOneAndDelete({ _id: messageId, sender: senderId });

const countUnread = (userId) =>
  Message.countDocuments({ recipient: userId, isRead: false });

const getRecentUnread = (userId, limit = 5) =>
  Message.find({ recipient: userId, isRead: false })
    .populate('sender', S).populate('listing', 'title image').sort({ createdAt: -1 }).limit(limit);

module.exports = { create, getByListing, getConversations, markRead, markListingRead, markConversationRead, markBulkRead, remove, countUnread, getRecentUnread };
