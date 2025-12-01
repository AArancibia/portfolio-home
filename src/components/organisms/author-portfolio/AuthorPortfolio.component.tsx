import React from 'react';
import WorkImage1 from '../../../assets/imgs/works/1.jpg';
import WorkImage3 from '../../../assets/imgs/works/3.jpg';

const AuthorPortfolio = () => {
  return (
    <div className="portfolio">
      <div className="sec-head mb-40 wow fadeInUp">
        <div className="d-inline-block">
          <div className="sub-title-icon d-flex align-items-center">
            <span className="icon pe-7s-portfolio"></span>
            <h6>My Portfolio</h6>
          </div>
        </div>
        <h3>Helping digital brands <br/> scale with design.</h3>
      </div>

      <div className="gallery">

        <div className="row">
          <div className="col-lg-6 items wow fadeInUp" data-wow-delay=".2s">
            <div className="item">
              <div className="img">
                <img src={WorkImage1} alt=""/>
                <a href="/bodega-project" target="_blank" className="link"></a>
              </div>
              <div className="cont d-flex align-items-center">
                <div>
                  <h6>Bodega Project</h6>
                  <span className="tag">Figma</span>
                </div>
                <div className="ml-auto">
                  <div className="arrow">
                    <a href="project-details.html">
                      <svg className="arrow-right"
                           xmlns="http://www.w3.org/2000/svg"
                        // xmlns:xlink="http://www.w3.org/1999/xlink"
                           x="0px" y="0px" viewBox="0 0 34.2 32.3"
                        // xml:space="preserve"
                           style={{strokeWidth: 2}}
                      >
                        <line x1="0" y1="16" x2="33" y2="16"></line>
                        <line x1="17.3" y1="0.7" x2="33.2" y2="16.5">
                        </line>
                        <line x1="17.3" y1="31.6" x2="33.5" y2="15.4">
                        </line>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 items wow fadeInUp" data-wow-delay=".8s">
            <div className="item">
              <div className="img">
                <img src={WorkImage3} alt=""/>
                <a href="/casino-project" target="_blank" className="link"></a>
              </div>
              <div className="cont d-flex align-items-center">
                <div>
                  <h6>Casino Dance Project</h6>
                  <span className="tag">Figma</span>
                </div>
                <div className="ml-auto">
                  <div className="arrow">
                    <a href="project-details.html">
                      <svg className="arrow-right"
                           xmlns="http://www.w3.org/2000/svg"
                        // xmlns:xlink="http://www.w3.org/1999/xlink"
                           x="0px" y="0px" viewBox="0 0 34.2 32.3"
                        // xml:space="preserve"
                           style={{strokeWidth: 2}}
                      >
                        <line x1="0" y1="16" x2="33" y2="16"></line>
                        <line x1="17.3" y1="0.7" x2="33.2" y2="16.5">
                        </line>
                        <line x1="17.3" y1="31.6" x2="33.5" y2="15.4">
                        </line>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 items wow fadeInUp" data-wow-delay=".8s">
            <div className="item">
              <div className="img">
                <img src={WorkImage3} alt=""/>
                <a href="/pwa-project" target="_blank" className="link"></a>
              </div>
              <div className="cont d-flex align-items-center">
                <div>
                  <h6>Course PWA Project</h6>
                  <span className="tag">Figma</span>
                </div>
                <div className="ml-auto">
                  <div className="arrow">
                    <a href="project-details.html">
                      <svg className="arrow-right"
                           xmlns="http://www.w3.org/2000/svg"
                           x="0px" y="0px" viewBox="0 0 34.2 32.3"
                           style={{strokeWidth: 2}}
                      >
                        <line x1="0" y1="16" x2="33" y2="16"></line>
                        <line x1="17.3" y1="0.7" x2="33.2" y2="16.5">
                        </line>
                        <line x1="17.3" y1="31.6" x2="33.5" y2="15.4">
                        </line>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AuthorPortfolio;
