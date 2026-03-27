import React, { Component } from 'react';
import {
    Card, CardImg, CardText, CardBody,
    CardTitle, CardSubtitle, Button 
} from 'reactstrap';

class R040_Card extends Component {
    render() {
        return (
            <div>
                <Card>
                    <CardImg top height="200px" src="https://cdn.newspenguin.com/news/photo/202006/1920_5382_140.jpg" alt="Card image" />
                    <CardBody>
                        <CardTitle>Card 제목</CardTitle>
                        <CardSubtitle>Card 부제목</CardSubtitle>
                        <CardText>Card 내용 Lorem Ipsum is simply dummy text.</CardText>
                        <Button>버튼</Button>
                    </CardBody>
                </Card>
            </div>
        );
    }
}

export default R040_Card;