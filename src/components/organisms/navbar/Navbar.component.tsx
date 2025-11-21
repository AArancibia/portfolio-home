import React from 'react';
import Logo from '../../atoms/logo/Logo.component';
import UserEmailInfoComponent from '../../atoms/user-email-info/UserEmail.component';

const NavbarComponent = () => {
  return (
    <nav className="navbar navbar-expand-lg pt-30 pb-0">
      <div className="container">
        <div className="row justify-content-between">
          <div className="col-lg-3 col-6">
            <Logo />
          </div>
          <div className="col-lg-3 col-6">
            <UserEmailInfoComponent />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavbarComponent;
