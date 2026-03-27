import React from 'react';
import {
    Card, CardImg, CardText, CardBody,
    CardTitle, CardSubtitle, Button
} from 'reactstrap';
import tree from '/image/tree.jpg';

const R040_FuncCard = () => {
    return (
        <div>
            <Card>
                <CardImg top height="200px" src={tree} alt="Card image cap" />
                <CardBody className="d-flex flex-column align-items-center">
                    <CardTitle>Card 제목</CardTitle>
                    <CardSubtitle>Card 부제목</CardSubtitle>
                    <CardText>Card 내용 Lorem Ipsum is simply dummy text.</CardText>
                    <Button>버튼</Button>
                </CardBody>
            </Card>
        </div>
    );
};

export default R040_FuncCard;