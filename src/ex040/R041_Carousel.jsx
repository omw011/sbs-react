import React, { Component } from 'react';
import { UncontrolledCarousel } from 'reactstrap';
import mac01 from '/image/mac01.png';
import mac02 from '/image/mac02.png';
import mac03 from '/image/mac03.png';

const items = [
    {
        src: mac01,
        altText: '슬라이드1 이미지 대체 문구',
        caption: '슬라이드1 설명',
        header: '슬라이드1 제목'
    },
    {
        src: mac02,
        altText: '슬라이드2 이미지 대체 문구',
        caption: '슬라이드2 설명',
        header: '슬라이드2 제목'
    },
    {
        src: mac03,
        altText: '슬라이드3 이미지 대체 문구',
        caption: '슬라이드3 설명',
        header: '슬라이드3 제목'
    }
];

class R041_Carousel extends Component {
    render() {
        return (
            <div>
                <UncontrolledCarousel items={items} />
            </div>
        );
    }
}

export default R041_Carousel;