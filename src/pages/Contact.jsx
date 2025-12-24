import { Container, Row, Col, Form, Button } from "react-bootstrap";

function Contact() {
  return (
    <section className=" text-white min-vh-100 py-5 mb-8">
      <Container>
        <Row className="align-items-center">
          
        
          <Col md={5} className="mb-4 mb-md-0">
            <h2 className="fw-bold mb-4">CONTACT ME</h2>

            <div className="mb-4">
              <h6 className="text-pink">MOBILE NO. </h6>
              <p className="small mb-0">+91 8485063825</p>
              
            </div>

            <div className="mb-4">
              <h6 className="text-pink">E-MAIL </h6>
              <p className="small mb-0">
                gordegayatri04@gmail.com
              </p>
              
            </div>

            <div>
              <h6 className="text-pink"> ADDRESS</h6>
              <p className="small mb-0">Kanchanwadi,Paithan Road ,Chh Smabhajinagar</p>
              <p className="small">
                India
              </p>
             
            </div>
          </Col>

         
          <Col md={7}>
            <Form>
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Enter a valid email address"
                      className="bg-transparent text-white border-secondary"
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter your name"
                      className="bg-transparent text-white border-secondary"
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your address"
                  className="bg-transparent text-white border-secondary"
                />
              </Form.Group>
              <Form.Group className="mb-4">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  placeholder="Enter your message"
                  className="bg-transparent text-white border-secondary"
                />
              </Form.Group>
              <Button
                variant="warning"
                className="px-5 rounded-pill fw-semibold btn btn-pink"
              >
                SUBMIT
              </Button>
            </Form>
          </Col>

        </Row>
      </Container>
    </section>
  );
}

export default Contact;
