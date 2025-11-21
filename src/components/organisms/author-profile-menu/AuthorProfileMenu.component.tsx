import React from 'react';
import ProfileImage from '../../../assets/imgs/header/profile.jpg';

const AuthorProfileMenuComponent = () => {
  return (
    <div id="sticky_item" className="sticky">
      <div className="left-area">
        <div className="menu-links ml-auto fz-18">
          <a href="#0" className="active" data-scroll-nav="0">
            <span className="icon pe-7s-home"></span>
            <span className="text">Home</span>
          </a>
          <a href="#0" data-scroll-nav="1">
            <span className="icon pe-7s-graph"></span>
            <span className="text">Services</span>
          </a>
          <a href="#0" data-scroll-nav="2">
            <span className="icon pe-7s-portfolio"></span>
            <span className="text">Portfolio</span>
          </a>
          <a href="#0" data-scroll-nav="3">
            <span className="icon pe-7s-note"></span>
            <span className="text">Blog</span>
          </a>
          <a href="#0" data-scroll-nav="4">
            <span className="icon pe-7s-map-marker"></span>
            <span className="text">Contact</span>
          </a>
        </div>
        <div className="author-profile">
          <div className="author-img">
            <div className="img">
              <img src={ProfileImage} alt=""/>
            </div>
          </div>
          <div className="author-info">
            <div className="text-center">
              <span className="main-color sub-title mb-10">FullStack Developer</span>
              <h4 className="fw-500">Hi, I'm Alexis Arancibia</h4>
            </div>
            <div className="social mt-20">
              <a href="#0" className="icon">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#0" className="icon">
                <i className="fab fa-behance"></i>
              </a>
              <a href="#0" className="icon">
                <i className="fab fa-dribbble"></i>
              </a>
            </div>
          </div>
          <div className="butns mt-30">
            <a href="#0" className="inf-butn" data-scroll-nav="4">
              <span>Contact Us</span>
            </a>
            <a href="#0" className="inf-butn">
              <span>Dwonload CV</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorProfileMenuComponent;
