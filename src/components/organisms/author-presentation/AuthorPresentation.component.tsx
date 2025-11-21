import React from 'react';

const AuthorPresentation = () => {
  return (
    <div className="hero">
      <div className="content">
        <h5 className="cd-headline slide">
          <span>Hello, I’m</span>
          <span className="cd-words-wrapper main-color">
                                                <b className="is-visible">Alexis Arancibia</b>
                                                <b>FullStack Developer</b>
                                                <b>UI/UX Designer</b>
                                            </span>
        </h5>
        <h1>I’m a Fullstack Developer and <span className="bord">UX / UI Designer</span>
          Based
          in
          Tokyo.</h1>
        <p className="text">I've done remote work for agencies, consulted for startups, and
          collaborated
          with talented people to create digital products for both business and
          consumer
          use.
        </p>
        <div className="stauts mt-50">
          <div className="d-flex align-items-center justify-content-between">
            <div className="mr-15">
              <div className="d-flex align-items-center">
                <h2>10+</h2>
                <p>Completed <br/> Projects</p>
              </div>
            </div>
            <div className="mr-15">
              <div className="d-flex align-items-center">
                <h2>6+</h2>
                <p>Years <br/> of Experience</p>
              </div>
            </div>
            <div>
              <div className="d-flex align-items-center">
                <h2>6k</h2>
                <p>Clients <br/> Worldwide</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorPresentation;
