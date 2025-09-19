import React from 'react';
import type {Contact, Action} from '../types';
import ContactItem from './ContactItem';
import {useState} from 'react';
import EditModal from './EditModal';

interface ContactListProps{
    contacts:Contact[];
    dispatch: React.Dispatch<Action>;
}
const ContactList: React.FC<ContactListProps> = ({contacts, dispatch }) => {
     const [editingContact, setEditingContact] = useState<Contact | undefined>(undefined);
  const [showModal, setShowModal] = useState(false);

  const handleEdit = (id: number) => {
    const contactToEdit = contacts.find((c) => c.id === id);

    if (!contactToEdit) {
      console.error("Contact not found:", id);
      return;
    }

    setEditingContact(contactToEdit);
    setShowModal(true);
  };

  const toggleModal = () => setShowModal((prev) => !prev);

    return (
        <div className = 'contacts-list'>
            <h3 className= 'contacts-list-title'>List of Contacts</h3>
            <div className= 'contacts-list-table-container'>
                <table className= 'contacts-list-table'>
                    <thead className= 'contacts-list-header'>
                        <tr>
                            <th>First Name</th>
                            <th>Last Naame</th>
                            <th>Phone Number</th>
                            <th>Email Address</th>
                            <th>Address</th>
                            <th>Edit</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {contacts.map((contact) => ( 
                           <ContactItem 
                           key={contact.id}
                           {...contact}
                           handleEdit={handleEdit}
                           dispatch={dispatch}
                          />

                        ))}
                    </tbody>
                </table>
            <EditModal
        showModal={showModal}
        dataToEdit={editingContact}
        toggleModal={toggleModal}
        dispatch={dispatch}
      />
                
            </div>
        </div>
    );
};

export default ContactList;