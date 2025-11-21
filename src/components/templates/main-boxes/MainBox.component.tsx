import React from 'react';
import SectionBox from '../section-boxes/SectionBox.component';
import AuthorPresentation from '../../organisms/author-presentation/AuthorPresentation.component';
import AuthorSkills from '../../organisms/author-skills/AuthorSkills.component';
import AuthorServices from '../../organisms/author-services/AuthorServices';
import AuthorPortfolio from '../../organisms/author-portfolio/AuthorPortfolio.component';
import AuthorResume from '../../organisms/author-resume/AuthorResume.component';
import AuthorTestimonials from '../../organisms/author-testimonials/AuthorTestimonials.component';
import AuthorBlog from '../../organisms/author-blog/AuthorBlog.component';
import AuthorContactForm from '../../organisms/author-contact-form/AuthorContactForm.component';
import AuthorContact from '../../organisms/author-contact/AuthorContact.component';

const MainBox = () => {
  return (
    <div className="main-boxs">
      <SectionBox dataScrollIndex="0">
        <AuthorPresentation />
      </SectionBox>

      <SectionBox dataScrollIndex="2">
        <AuthorPortfolio />
      </SectionBox>

      <SectionBox dataScrollIndex="0">
        <AuthorSkills />
      </SectionBox>

      <SectionBox dataScrollIndex="1">
        <AuthorServices />
      </SectionBox>

      <SectionBox dataScrollIndex="">
        <AuthorResume />
      </SectionBox>


      <SectionBox dataScrollIndex="">
        <AuthorTestimonials></AuthorTestimonials>
      </SectionBox>


      <SectionBox dataScrollIndex="3">
        <AuthorBlog></AuthorBlog>
      </SectionBox>


      <SectionBox dataScrollIndex="4">
        <AuthorContactForm></AuthorContactForm>
      </SectionBox>


      <SectionBox dataScrollIndex="">
        <AuthorContact></AuthorContact>
      </SectionBox>
    </div>
  );
};

export default MainBox;
