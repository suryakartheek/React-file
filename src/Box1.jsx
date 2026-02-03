import React from 'react';

const Box1 = () => {
  const boxStyle = {
    width: '100%',
    height: '100px',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
    fontSize: '24px',
  
    backgroundColor: 'purple', 
  };

  return <div style={boxStyle}><h1> HEADER </h1></div>;
};

export default Box1;