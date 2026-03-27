import React, { Component } from 'react';
import { Form, Label, Input, Row, Col, FormGroup } from 'reactstrap'

class R044_Form extends Component {
    render() {
        return (
                <Form>
                    <Label for='gender'>Gender</Label>
                    <Input type='select' bsSize='sm' id='gender'>
                        <option>no select</option>
                        <option>female</option>
                        <option>male</option>
                    </Input>
                    <Row>
                        <Col md={6}>
                            <FormGroup>
                                <Label for="address">address</Label>
                                <Input type="text" id="address" />
                            </FormGroup>
                        </Col>
                        <Col md={4}>
                            <FormGroup>
                                <Label for="mobile">mobile</Label>
                                <Input type="text" id="mobile" />
                            </FormGroup>
                        </Col>
                        <Col md={2}>
                            <FormGroup>
                                <Label for="age">age</Label>
                                <Input type="text" id="age" />
                            </FormGroup>
                        </Col>
                    </Row>
                </Form>
        );
    }
}

export default R044_Form;