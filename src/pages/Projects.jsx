import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

import fitnessImg from "../assets/fitness.jpg";
import wasteImg from "../assets/waste.jpg";
import zerodhaImg from "../assets/Stock.jpg";

function Projects() {
  return (
    <section className=" min-vh-100 py-5">
      <Container>
        <h2 className="text-center text-light mb-5">My Projects</h2>

        <Row className="g-4">
          
          <Col md={4} sm={6}>
          <Card className="bg-transparent border border-danger text-white h-100 project-card">
          <div style={{ height: "200px",  overflow: "hidden" }}>
          <Card.Img
           src={fitnessImg}
           alt="Fitness Tracker"
           className="w-100 h-100"
           style={{ objectFit: "cover" }}
           />
          </div>

          <Card.Body className="text-start">
          <Card.Title className="text-pink fs-6">
            Fitness Tracker Website
          </Card.Title>
          <Card.Text className="small text-white">
           A web application to track workouts and fitness goals.
           <div className="technology">
            <span className="bg-pink">HTML</span><span>CSS</span><span>JavaScript</span>
           </div>
          </Card.Text>
          </Card.Body>
          </Card>
          </Col>          
          <Col md={4} sm={6}>
            <Card className="bg-transparent border border-danger text-white h-100 project-card">
              <Card.Img
                variant="top"
                src={wasteImg}
                alt="Smart Waste Segregation"
                className="img-fluid"
                style={{ height: "200px", objectFit: "cover" }}
              />

              <Card.Body className="text-start">
                <Card.Title className="text-pink fs-6">
                  Smart Waste Segregation
                </Card.Title>
                <Card.Text className="small text-white">
                  ML-based waste classification system using Flask.
                  <div class="technology">
                    <span>HTML</span><span>CSS</span><span>Javascript</span>
                    <span>CNN</span><span>Tenserflow</span><span>python</span>
                    <span>Flask</span>
                  </div>
                </Card.Text>               
              </Card.Body>
            </Card>
          </Col>   
          <Col md={4} sm={6}>
            <Card className="bg-transparent border border-danger text-white h-100 project-card">
              <Card.Img
                variant="top"
                src={zerodhaImg}
                alt="Zerodha Clone"
                className="img-fluid"
                style={{ height: "200px", objectFit: "cover" }}
              />

              <Card.Body className="text-start">
                <Card.Title className="text-pink fs-6">
                  Stock Trading Platform
                </Card.Title>
                <Card.Text className="small text-white">
                  Trading platform UI built using React & MongoDB.
                  <div className="technology">
                    <span>HTML</span><span>CSS</span><span>JavaScript</span>
                    <span>React.js</span><span>Nodejs</span><span>MongoDB</span>
                  </div>
                </Card.Text>
                
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Projects;
