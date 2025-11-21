import React from 'react';
import ServiceImage1 from '../../../assets/imgs/serv-img/1.png';
import ServiceImage2 from '../../../assets/imgs/serv-img/2.png';
import ServiceImage3 from '../../../assets/imgs/serv-img/3.png';
import ServiceImage4 from '../../../assets/imgs/serv-img/4.png';

const AuthorServices = () => {
  return (
    <div className="services">
      <div className="sec-head mb-80 wow fadeInUp">
        <div className="d-inline-block">
          <div className="sub-title-icon d-flex align-items-center">
            <span className="icon pe-7s-bell"></span>
            <h6>My Services</h6>
          </div>
        </div>
        <h3>What Services I Provide ?</h3>
      </div>
      <div className="row">
        <div className="col-md-6">
          <div className="item bord mb-30 wow fadeInUp" data-wow-delay=".2s">
            <div className="cont">
              <div className="d-flex align-items-center mb-30">
                <div>
                                                            <span className="icon-img-50 mr-30">
                                                                <img src={ServiceImage3} alt=""/>
                                                            </span>
                </div>
                <div>
                  <span className="opacity-7 fz-13 mb-5">8 Projects</span>
                  <h5 className="fz-20">UI/UX Design</h5>
                </div>
              </div>
              <p>There are many variations of passages of available but to the
                majority
                have suffered
                but
                the into majority.</p>
              <a href="services.html" className="mt-30 underline sub-title ls1">
                <span>Read More</span>
              </a>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="item bord mb-30 wow fadeInUp" data-wow-delay=".4s">
            <div className="cont">
              <div className="d-flex align-items-center mb-30">
                <div>
                                                            <span className="icon-img-50 mr-30">
                                                                <img src={ServiceImage4} alt=""/>
                                                            </span>
                </div>
                <div>
                  <span className="opacity-7 fz-13 mb-5">8 Projects</span>
                  <h5 className="fz-20">Web Development</h5>
                </div>
              </div>
              <p>There are many variations of passages of available but to the
                majority
                have suffered
                but
                the into majority.</p>
              <a href="services.html" className="mt-30 underline sub-title ls1">
                <span>Read More</span>
              </a>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="item bord sm-mb30 wow fadeInUp" data-wow-delay=".6s">
            <div className="cont">
              <div className="d-flex align-items-center mb-30">
                <div>
                                                            <span className="icon-img-50 mr-30">
                                                                <img src={ServiceImage1} alt=""/>
                                                            </span>
                </div>
                <div>
                  <span className="opacity-7 fz-13 mb-5">8 Projects</span>
                  <h5 className="fz-20">Branding Design</h5>
                </div>
              </div>
              <p>There are many variations of passages of available but to the
                majority
                have suffered
                but
                the into majority.</p>
              <a href="services.html" className="mt-30 underline sub-title ls1">
                <span>Read More</span>
              </a>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="item bord wow fadeInUp" data-wow-delay=".8s">
            <div className="cont">
              <div className="d-flex align-items-center mb-30">
                <div>
                                                            <span className="icon-img-50 mr-30">
                                                                <img src={ServiceImage2} alt=""/>
                                                            </span>
                </div>
                <div>
                  <span className="opacity-7 fz-13 mb-5">8 Projects</span>
                  <h5 className="fz-20">App Design</h5>
                </div>
              </div>
              <p>There are many variations of passages of available but to the
                majority
                have suffered
                but
                the into majority.</p>
              <a href="services.html" className="mt-30 underline sub-title ls1">
                <span>Read More</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorServices;
