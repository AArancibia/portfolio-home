import React from 'react';
import LogoImage from '../../../assets/imgs/logo-light.png';

const Logo = () => {
  return (
    <div>
      <a className="logo icon-img-70" href="#">
        <img src={LogoImage} alt="logo"/>
      </a>
    </div>
  );
};

export default Logo;
