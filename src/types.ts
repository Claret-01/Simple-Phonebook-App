export interface Contact {
 id: number;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    address: string;
    emailAddress: string;
  }
  
  export interface Action {
    type: 'ADD_CONTACT' | 'UPDATE_CONTACT' | 'DELETE_CONTACT'
    payload: Contact | Update;
  }

  export interface Update {
    id: number;
    updates?: Contact;
  }