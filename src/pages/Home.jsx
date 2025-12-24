import Container from 'react-bootstrap/Container'
import Button from 'react-bootstrap/Button'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import myImage from '../assets/Its_me.jpeg'
import 'bootstrap-icons/font/bootstrap-icons.css';

function Home() {
  return (
    <section className="home-section bg-transparent text-dark " id="home" >
      <Container>
        <Row className="min-vh-100 pt-5 mt-5">
          <Col md={6} className="text-white">
            <h1 className="display-5 fw-bold " > Hi.., </h1>
            <h1 className="display-5 fw-bold">I'm <span className="text-pink">Gayatri Gorde...</span>
            </h1>
            <p className="lead mt-3">
             <b>A Passionate Web Developer focused on building responsive, user-friendly websites and web applications.</b>
            </p>
            <Button  href="#Contact" className="mt-3 px-4 py-2 rounded-pill btn btn-pink border border-pink ">
              Contact Me
            </Button>
            <div className="d-flex justify-content-center gap-4 mt-4">
             <a href="https://github.com/GayatriGorde" className="icon-circle">
                <i className="bi bi-github fs-3"></i>
             </a>

             <a href="https://www.linkedin.com/in/gayatri-gorde-1636b9296" className="icon-circle">
             <i className="bi bi-linkedin fs-3"></i>
             </a>

             <a href="mailto:gordegayatri04@gmail.com"className="icon-circle">
             <i className="bi bi-envelope fs-3"></i>
             </a>
            </div>

          </Col>
          <Col md={6} className="text-center">
            <div className="avatar-circle">
              <img
                src={myImage}
                alt="profile"
                className="img-fluid rounded-circle"
                style={{ width: '350px', height: '350px', objectFit: 'cover' }}/>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
export default Home;