import React from 'react';
import ResumeImage1 from '../../../assets/imgs/resume/s1.png'
import ResumeImage3 from '../../../assets/imgs/resume/s3.png'
import ResumeImage5 from '../../../assets/imgs/resume/s5.png'

const AuthorSkills = () => {
  return (
    <div className="skills">
      <div className="sec-head mb-80 wow fadeInUp">
        <div className="sub-title-icon d-flex align-items-center">
          <span className="icon pe-7s-gym"></span>
          <h6>My Skills</h6>
        </div>
        <h3>My Advantages</h3>
      </div>
      <div className="row">
        <div className="col-md-6">
          <div className="item mb-30">
            <div className="d-flex align-items-center mb-30">
              <div className="mr-30">
                <div className="img icon-img-40">
                  <img src={ResumeImage1} alt=""/>
                </div>
              </div>
              <div>
                <h6 className="fz-18">UI / UX Design</h6>
              </div>
            </div>
            <div className="skill-progress">
              <span className="progres" data-value="95%"></span>
            </div>
            <span className="value">95%</span>
          </div>
        </div>
        <div className="col-md-6">
          <div className="item mb-30">
            <div className="d-flex align-items-center mb-30">
              <div className="mr-30">
                <div className="img icon-img-40">
                  <img src="" alt=""/>
                </div>
              </div>
              <div>
                <h6 className="fz-18">Development</h6>
              </div>
            </div>
            <div className="skill-progress">
              <span className="progres" data-value="90%"></span>
            </div>
            <span className="value">90%</span>
          </div>
        </div>
        <div className="col-md-6">
          <div className="item sm-mb30">
            <div className="d-flex align-items-center mb-30">
              <div className="mr-30">
                <div className="img icon-img-40">
                  <img src={ResumeImage3} alt=""/>
                </div>
              </div>
              <div>
                <h6 className="fz-18">Graphic Design</h6>
              </div>
            </div>
            <div className="skill-progress">
              <span className="progres" data-value="85%"></span>
            </div>
            <span className="value">85%</span>
          </div>
        </div>
        <div className="col-md-6">
          <div className="item">
            <div className="d-flex align-items-center mb-30">
              <div className="mr-30">
                <div className="img icon-img-40">
                  <img src={ResumeImage5} alt=""/>
                </div>
              </div>
              <div>
                <h6 className="fz-18">sketch</h6>
              </div>
            </div>
            <div className="skill-progress">
              <span className="progres" data-value="80%"></span>
            </div>
            <span className="value">80%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorSkills;
