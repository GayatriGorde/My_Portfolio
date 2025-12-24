import { Container, Row, Col, Card } from "react-bootstrap";

function About() {
  return (
    <section id="about" className="text-white py-5 min-vh-100">
      <Container>
        <h2 className="text-center mb-4 fw-bold">ABOUT</h2>

        <Row className="justify-content-center align-items-stretch g-4">

         
          <Col md={4}>
            <Card className="bg-transparent text-white border border-danger project-card h-100">
              <Card.Body className="p-3 text-start">
                <h6 className="mb-2 text-pink">TECHNICAL EXPERTISE</h6>

                <ul className="mb-0 small ps-3">
                  <li>Programming Languages: Python, Java, HTML5, CSS3, JavaScript, SQL</li>
                  <li>Tools: VS Code, Eclipse IDE, MySQL, PyCharm, Jupyter</li>
                  <li>Database: MySQL, XAMPP Server</li>
                  <li>Operating System: Windows 11</li>
                  <li>Frameworks: Flask, Bootstrap</li>
                  <li>Libraries: TensorFlow, Matplotlib, NumPy</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>

          
          <Col md={4}>
            <Card className="bg-transparent text-white border border-danger project-card h-100">
              <Card.Body className="p-3 text-start">
                <h6 className="text-pink mb-3">ACADEMIC HISTORY</h6>

                <ul className="mb-0 small ps-3">
                  <li className="mb-3">
                    <p className="fw-semibold mb-1">
                      B.Tech | Computer Science and Engineering
                      <span className="text-pink"> (8.1 CGPA)</span>
                    </p>
                    <p className="mb-0 text-light">
                      CSMSS College of Engineering, Aurangabad<br />
                      DBATU, Maharashtra (2022–2026)
                    </p>
                  </li>

                  <li className="mb-3">
                    <p className="fw-semibold mb-1">
                      12th (HSC)
                      <span className="text-pink"> (80.81%)</span>
                    </p>
                    <p className="mb-0 text-light">
                      Maharashtra State Board (2020–2022)
                    </p>
                  </li>

                  <li>
                    <p className="fw-semibold mb-1">
                      10th (SSC)
                      <span className="text-pink"> (94.93%)</span>
                    </p>
                    <p className="mb-0 text-light">
                      Maharashtra State Board (2015–2020)
                    </p>
                  </li>
                </ul>
              </Card.Body>
            </Card>
          </Col>

         
          <Col md={4}>
            <Card className="bg-transparent text-white border border-danger project-card h-100">
              <Card.Body className="p-3 text-start">
                <h6 className="mb-2 text-pink">CERTIFICATIONS</h6>

                <ul className="mb-0 small ps-3">
                  <li>NPTEL – Programming in Java</li>
                  <li>NPTEL – Database Management</li>
                  <li>NPTEL – Cloud Computing</li>
                  <li>HackerRank – Python Basics</li>
                  <li>IoT Bootcamp Certification</li>
                  <li>Infosys Springboard – Python (Basic & Advanced)</li>
                  <li>Google Cloud – Future of AI & Security</li>
                  <li>Full-Stack Internship – Cognifyz Technologies</li>
                </ul>
              </Card.Body>
            </Card>
          </Col>

        </Row>
      </Container>
    </section>
  );
}

export default About;
