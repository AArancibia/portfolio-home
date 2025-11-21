import React from 'react';

const AuthorBlog = () => {
  return (
    <div className="blog">
      <div className="sec-head mb-80 wow fadeInUp">
        <div className="d-inline-block">
          <div className="sub-title-icon d-flex align-items-center">
            <span className="icon pe-7s-note"></span>
            <h6>My Blogs</h6>
          </div>
        </div>
        <h3>Exploring the <br/> World Through Our Blog</h3>
      </div>
      <div className="row">
        <div className="col-md-6">
          <div className="item mb-50 bord wow fadeInUp" data-wow-delay=".2s">
            <div className="img">
              <img src="assets/imgs/blog/1.jpg" alt=""/>
            </div>
            <div className="cont">
              <span className="date mb-10">20 July 2020</span>
              <h4>
                <a href="blog-details.html">12 Tips to Leading an Extraordinary Company</a>
              </h4>
              <a href="blog-details.html" className="mt-30 underline sub-title ls1">
                <span>Read More</span>
              </a>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="item mb-50 bord wow fadeInUp" data-wow-delay=".4s">
            <div className="img">
              <img src="assets/imgs/blog/2.jpg" alt=""/>
            </div>
            <div className="cont">
              <span className="date mb-10">20 July 2020</span>
              <h4>
                <a href="blog-details.html">12 Tips to Leading an Extraordinary Company</a>
              </h4>
              <a href="blog-details.html" className="mt-30 underline sub-title ls1">
                <span>Read More</span>
              </a>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="item bord sm-mb50 wow fadeInUp" data-wow-delay=".6s">
            <div className="img">
              <img src="assets/imgs/blog/3.jpg" alt=""/>
            </div>
            <div className="cont">
              <span className="date mb-10">20 July 2020</span>
              <h4>
                <a href="blog-details.html">12 Tips to Leading an Extraordinary Company</a>
              </h4>
              <a href="blog-details.html" className="mt-30 underline sub-title ls1">
                <span>Read More</span>
              </a>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="item bord wow fadeInUp" data-wow-delay=".8s">
            <div className="img">
              <img src="assets/imgs/blog/1.jpg" alt=""/>
            </div>
            <div className="cont">
              <span className="date mb-10">20 July 2020</span>
              <h4>
                <a href="blog-details.html">12 Tips to Leading an Extraordinary Company</a>
              </h4>
              <a href="blog-details.html" className="mt-30 underline sub-title ls1">
                <span>Read More</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthorBlog;
