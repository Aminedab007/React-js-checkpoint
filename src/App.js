import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  Navbar,
  Container,
  Nav,
  Card,
  Button,
  Form,
  Row,
  Col,
} from "react-bootstrap";

function App() {
  return (
    <>
      {/* 🌈 Structure principale avec fond clair */}
      <div
        className="App d-flex flex-column justify-content-between"
        style={{
          background: "linear-gradient(180deg, #f8f9ff 0%, #ffffff 100%)",
          minHeight: "100vh",
        }}
      >
        {/* 🌈 Navbar dégradée */}
        <Navbar
          expand="lg"
          style={{ background: "linear-gradient(90deg, #7b2ff7, #f107a3)" }}
          variant="dark"
          className="shadow-sm"
        >
          <Container>
            <Navbar.Brand
              href="#home"
              style={{ fontWeight: "600", letterSpacing: "1px" }}
            >
              <i className="bi bi-lightning-charge-fill"></i> Amine React
              Checkpoint
            </Navbar.Brand>
            <Nav className="ms-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#projects">Projects</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* 🌟 Titre principal avec dégradé */}
        <h1
          className="text-center mt-5"
          style={{
            background: "linear-gradient(90deg, #7b2ff7, #f107a3)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "700",
          }}
        >
          Welcome to My Stylish React App
        </h1>

        {/* 💎 Cartes */}
        <div className="d-flex justify-content-center mt-5 gap-4 flex-wrap">
          {[1, 2, 3].map((num) => (
            <Card
              key={num}
              style={{
                width: "18rem",
                border: "none",
                borderRadius: "16px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              className="card-hover"
            >
              <Card.Body>
                <Card.Title className="text-center">Card {num}</Card.Title>
                <Card.Text className="text-center text-muted">
                  This is card {num} — React Bootstrap with a custom design.
                </Card.Text>
                <div className="d-flex justify-content-center">
                  <Button
                    variant={
                      num === 1 ? "primary" : num === 2 ? "success" : "warning"
                    }
                    style={{ borderRadius: "20px", padding: "8px 20px" }}
                  >
                    Explore
                  </Button>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>

        {/* 📨 Formulaire de contact */}
        <Container id="contact" className="mt-5 mb-5">
          <h2
            className="text-center mb-4"
            style={{
              background: "linear-gradient(90deg, #7b2ff7, #f107a3)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: "600",
            }}
          >
            Contact Me
          </h2>

          <Form
            style={{
              maxWidth: "700px",
              margin: "0 auto",
              background: "#ffffff",
              padding: "30px",
              borderRadius: "15px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            }}
          >
            <Row className="mb-3">
              <Col>
                <Form.Control type="text" placeholder="Your Name" required />
              </Col>
              <Col>
                <Form.Control type="email" placeholder="Your Email" required />
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Your Message..."
                required
              />
            </Form.Group>
            <div className="text-center">
              <Button
                variant="primary"
                type="submit"
                style={{
                  borderRadius: "20px",
                  padding: "8px 25px",
                  background: "linear-gradient(90deg, #7b2ff7, #f107a3)",
                  border: "none",
                }}
              >
                Send Message
              </Button>
            </div>
          </Form>
        </Container>

        {/* 🌇 Footer */}
        <footer
          style={{
            background: "linear-gradient(90deg, #7b2ff7, #f107a3)",
            color: "#fff",
            padding: "15px 0",
            textAlign: "center",
            boxShadow: "0 -2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <p style={{ margin: 0, fontWeight: 500 }}>
            © 2025 Amine Dab — React Checkpoint Project
          </p>
          <small>Made with ❤️ using React & Bootstrap</small>
        </footer>
      </div>
    </>
  );
}

export default App;
