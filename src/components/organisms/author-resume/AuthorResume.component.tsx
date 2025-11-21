import React from 'react';

const AuthorResume = () => {
  return (
    <div className="resume">
      <div className="sec-head mb-80 wow fadeInUp">
        <div className="d-inline-block">
          <div className="sub-title-icon d-flex align-items-center">
            <span className="icon pe-7s-note2"></span>
            <h6>My Resume</h6>
          </div>
        </div>
        <h3>Education & Experience</h3>
      </div>

      <div className="wow fadeInUp" data-wow-delay=".5s">
        <div className="resume-swiper2" data-carousel="swiper" data-space="50"
             data-speed="1000">
          <div id="content-carousel-container-unq-resume" className="swiper-container"
               data-swiper="container">
            <div className="swiper-wrapper">
              <div className="swiper-slide">
                <div className="item text-center">
                  <h6 className="main-color date fz-15 mb-60">2021 - Present</h6>
                  <h5>Framer Designer & Developer</h5>
                  <span className="opacity-8 fw-500 mt-10">[ at Ui-Themez ]</span>
                  <p className="fz-13 mt-15">Crafting captivating digital
                    experiences that put users at the heart of the design.
                    Elevate your product to increased user satisfaction and
                    loyalty.</p>
                </div>
              </div>
              <div className="swiper-slide">
                <div className="item text-center">
                  <h6 className="main-color date fz-15 mb-60">2018 - 2020</h6>
                  <h5>Front-End WordPress Developer</h5>
                  <span className="opacity-8 fw-500 mt-10">[ at Ui-Themez ]</span>
                  <p className="fz-13 mt-15">Crafting captivating digital
                    experiences that put users at the heart of the design.
                    Elevate your product to increased user satisfaction and
                    loyalty.</p>
                </div>
              </div>
              <div className="swiper-slide">
                <div className="item text-center">
                  <h6 className="main-color date fz-15 mb-60">2015 - 2017</h6>
                  <h5>Web Designer</h5>
                  <span className="opacity-8 fw-500 mt-10">[ at Envato Market
                                                                ]</span>
                  <p className="fz-13 mt-15">Crafting captivating digital
                    experiences that put users at the heart of the design.
                    Elevate your product to increased user satisfaction and
                    loyalty.</p>
                </div>
              </div>
              <div className="swiper-slide">
                <div className="item text-center">
                  <h6 className="main-color date fz-15 mb-60">2010 - 2014</h6>
                  <h5>Bachelor's Degree in Design</h5>
                  <span className="opacity-8 fw-500 mt-10">[ US RMIT University
                                                                ]</span>
                  <p className="fz-13 mt-15">Crafting captivating digital
                    experiences that put users at the heart of the design.
                    Elevate your product to increased user satisfaction and
                    loyalty.</p>
                </div>
              </div>
            </div>
            <div className="swiper-pagination"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorResume;
