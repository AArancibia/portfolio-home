import NavbarComponent from './components/organisms/navbar/Navbar.component';
import './root.component.scss';
import AuthorProfileMenuComponent from './components/organisms/author-profile-menu/AuthorProfileMenu.component';
import MainBox from './components/templates/main-boxes/MainBox.component';

export default function Root(props) {
  return <>
    <NavbarComponent></NavbarComponent>
    <main className="container">
      <section className="main-sec pt-80 pb-80">
        <div className="row sm-marg">
          <div className="col-lg-4">
            <AuthorProfileMenuComponent />
          </div>
          <div className="col-lg-8">
            <MainBox></MainBox>
          </div>
        </div>
      </section>
    </main>
  </>
    ;
}
