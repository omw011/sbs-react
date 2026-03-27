import React, { Component } from 'react';
import { InputGroup, InputGroupText, Input, Button } from 'reactstrap';

class R045_InputGroup extends Component {
    render() {
        return (
            <>
                <InputGroup>
                    <Input placeholder="userid" />
                    <InputGroupText>@reactmail.com</InputGroupText>
                </InputGroup>
                <InputGroup>
                    <Button>버튼</Button>
                    <Input/>
                </InputGroup>
            </>
        );
    }
}

export default R045_InputGroup;