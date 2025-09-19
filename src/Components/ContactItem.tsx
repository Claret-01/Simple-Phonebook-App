import React from 'react';
import {AiFillEdit, AiFillDelete} from 'react-icons/ai';
import type {Contact, Action} from '../types';

interface ExtraProps {
    handleEdit: (id: number) => void;
    dispatch: React.Dispatch<Action>
}

const ContactItem: React.FC<Contact & ExtraProps> = ({id, firstName, lastName, phoneNumber, emailAddress, address, handleEdit, dispatch }) => {
    return (
        <tr>
            <td>{firstName}</td>
            <td>{lastName}</td>
            <td>{phoneNumber}</td>
            <td>{emailAddress}</td>
            <td>{address}</td>
            <td>
                <AiFillEdit size={20} onClick={() => handleEdit(id)} color='blue' className='icon' />
            </td>
            <td>
                <AiFillDelete size= {20} onClick={() => {const confirmDelete = window.confirm(
                    `Are you sure you want to delete contact for user ${firstName} ${lastName}?`);
                    if (confirmDelete) {
                        dispatch({
                            type: 'DELETE_CONTACT',
                            payload: {id}
                        });
                    }
                }}
                  color='red' className ='icon' />
            </td>
        </tr>
    );
};

export default ContactItem;