import React from 'react';

const AuthorContact = () => {
  return (
    <div className="contact">
      <div className="sec-head mb-80">
        <div className="d-inline-block">
          <div className="sub-title-icon d-flex align-items-center">
            <span className="icon pe-7s-map-marker"></span>
            <h6>Contact Us</h6>
          </div>
        </div>
        <h3>Let's Get in Touch!</h3>
      </div>
      <div className="info mb-80">
        <div className="row">
          <div className="col-md-6">
            <div className="item mb-30 d-flex align-items-center">
              <div className="mr-15">
                <span className="icon fz-40 main-color pe-7s-call"></span>
              </div>
              <div className="mr-10">
                <h6 className="opacity-7">Phone</h6>
              </div>
              <div className="ml-auto">
                <h4>+81 80 9644 8032</h4>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="item mb-30 d-flex align-items-center">
              <div className="mr-15">
                <span className="icon fz-40 main-color pe-7s-mail"></span>
              </div>
              <div className="mr-10">
                <h6 className="opacity-7">Email</h6>
              </div>
              <div className="ml-auto">
                <h4>
                  <a href="mailto:alexis2396@email.com">alexis2396@email.com</a>
                </h4>
              </div>
            </div>
          </div>
          <div className="col-12">
            <div className="item d-flex align-items-center">
              <div className="mr-15">
                <span className="icon fz-40 main-color pe-7s-map-marker"></span>
              </div>
              <div className="mr-10">
                <h6 className="opacity-7">Address</h6>
              </div>
              <div className="ml-auto">
                <h4>Tokyo, Japan</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="google-map">
        <iframe id="gmap_canvas"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d831455.1965594562!2d139.11044716690677!3d35.50744657469007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x605d1b87f02e57e7%3A0x2e01618b22571b89!2sTokyo%2C%20Japan!5e0!3m2!1sen!2sus!4v1744938713156!5m2!1sen!2sus">
        </iframe>
      </div>
    </div>
  );
};

export default AuthorContact;
