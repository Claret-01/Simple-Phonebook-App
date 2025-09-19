import React from 'react';
import {Container} from 'react-bootstrap';

const Header: React.FC = () => {
    return (
        <header>
            <Container className= "d-flex justify-content-center">
                <h1> PhoneBook Application</h1>
            </Container>
        </header>
    );
};

export default Header;
