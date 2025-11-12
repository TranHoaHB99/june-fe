// Utility functions for localStorage

export const getUsers = () => {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : [];
};

export const saveUser = (user) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem('users', JSON.stringify(users));
};

export const findUserByEmail = (email) => {
  const users = getUsers();
  return users.find(user => user.email === email);
};

export const getContacts = () => {
  const contacts = localStorage.getItem('contacts');
  return contacts ? JSON.parse(contacts) : [];
};

export const saveContacts = (contacts) => {
  localStorage.setItem('contacts', JSON.stringify(contacts));
};

export const addContact = (contact) => {
  const contacts = getContacts();
  const newContact = {
    ...contact,
    id: Date.now().toString(),
  };
  contacts.push(newContact);
  saveContacts(contacts);
  return newContact;
};

export const updateContact = (id, updatedContact) => {
  const contacts = getContacts();
  const index = contacts.findIndex(c => c.id === id);
  if (index !== -1) {
    contacts[index] = { ...updatedContact, id };
    saveContacts(contacts);
    return contacts[index];
  }
  return null;
};

export const deleteContact = (id) => {
  const contacts = getContacts();
  const filtered = contacts.filter(c => c.id !== id);
  saveContacts(filtered);
  return filtered;
};

export const getContactById = (id) => {
  const contacts = getContacts();
  return contacts.find(c => c.id === id);
};

export const setCurrentUser = (user) => {
  localStorage.setItem('currentUser', JSON.stringify(user));
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

export const clearCurrentUser = () => {
  localStorage.removeItem('currentUser');
};

