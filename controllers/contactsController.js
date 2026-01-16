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

 
const createContact = async (req, res) => {
  const db = getDb();

  const contact = {
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    favoriteColor: req.body.favoriteColor,
    birthday: req.body.birthday
  };

  const response = await db.collection('contacts').insertOne(contact);

  if (response.acknowledged) {
    res.status(201).json({ id: response.insertedId });
  } else {
    res.status(500).json({ error: 'Failed to create contact' });
  }
};

const updateContact = async (req, res) => {
  const db = getDb();
  const contactId = new ObjectId(req.params.id);

  const contact = {
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    favoriteColor: req.body.favoriteColor,
    birthday: req.body.birthday
  };

  const response = await db
    .collection('contacts')
    .replaceOne({ _id: contactId }, contact);

  if (response.modifiedCount > 0) {
    res.status(204).send();
  } else {
    res.status(500).json({ error: 'Failed to update contact' });
  }
};

const deleteContact = async (req, res) => {
  const db = getDb();
  const contactId = new ObjectId(req.params.id);

  const response = await db
    .collection('contacts')
    .deleteOne({ _id: contactId });

  if (response.deletedCount > 0) {
    res.status(200).json({ message: 'Contact deleted' });
  } else {
    res.status(500).json({ error: 'Failed to delete contact' });
  }
};


module.exports = {
  getAllContacts,
  getSingleContact,
  createContact,
  updateContact,
  deleteContact
};


