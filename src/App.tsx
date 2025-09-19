import React,  { useReducer, useState, useEffect } from 'react';
import Header from './Components/Header';
import ContactForm from './Components/ContactForm';
import ContactList from './Components/ContactList';
import {contactsReducer} from './Reducers/contactsReducer';
import type {AppState} from './Reducers/contactsReducer';
import type {Contact} from './types';
import EditModal from './Components/EditModal';


const initialState: AppState = {
  contacts: []
};

const App: React.FC = () => {
  const [state, dispatch] = useReducer(contactsReducer, initialState);
  const [showModal, setShowModal] = useState(false);
  const [dataToEdit, setDataToEdit] = useState<Contact | undefined>(undefined);
  useEffect(() => {
    if (!showModal) {
      setDataToEdit(undefined);
    }
  }, [showModal]);
  const toggleModal = () => {
    setShowModal((show) => !show);
  };
  const handleEdit = (id: number) => {
    setDataToEdit(state.contacts.find((contact) => contact.id === id));
    toggleModal();
  };
   return (
    <>
      <Header />
      <div style={{ display: 'flex' }}>
        <ContactForm 
        dispatch={dispatch}
        dataToEdit={dataToEdit}
        toggleModal={toggleModal}
        />
        <hr />
        {state.contacts.length > 0 && (
        <ContactList 
        contacts={state.contacts}
        handleEdit={handleEdit}
        dispatch={dispatch}
        />)}
      </div>
      <EditModal 
       showModal={showModal}
       dataToEdit={dataToEdit}
       toggleModal={toggleModal}
       dispatch={dispatch}
       />
    </>
  );
};

export default App;