import React from 'react';

const SectionBox = ({children, dataScrollIndex}) => {
  return (
    <div className="sec-box" data-scroll-index={dataScrollIndex}>

      <div className="bg"></div>

      <div className="content-box">
        {children}
      </div>
    </div>
  );
};

export default SectionBox;
