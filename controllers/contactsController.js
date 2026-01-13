const { getDb } = require('../db/connect');
const { ObjectId } = require('mongodb');

const getAllContacts = async (req, res) => {
  const db = getDb();
  const result = await db.collection('contacts').find();
  const contacts = await result.toArray();
  res.status(200).json(contacts);
};

const getSingleContact = async (req, res) => {
  const db = getDb();
  const contactId = new ObjectId(req.params.id);
  const result = await db.collection('contacts').findOne({ _id: contactId });
  res.status(200).json(result);
};

module.exports = {
  getAllContacts,
  getSingleContact
};
