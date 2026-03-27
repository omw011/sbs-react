import React, { useState } from 'react';
import { Button, ButtonGroup } from 'reactstrap'

const R038_FunctionButtonGroup = () => {
    const [number, setNumber] = useState(10);

    const move = (type, e) => {
        switch (type) {
            case 'Minus':
                setNumber(number - 1);
                break;
            case 'Reset':
                setNumber(0)
                break;
            case 'Plus':
                setNumber(number + 1);
                break;
        }
    }
    
    return (
        <div>
            <ButtonGroup>
                <Button onClick={e => move('Minus')}>-</Button>
                <Button onClick={e => move('Reset')}>Reset</Button>
                <Button onClick={e => move('Plus')}>+</Button>
            </ButtonGroup>
            <br />{number}
        </div>
    );
};

export default R038_FunctionButtonGroup;