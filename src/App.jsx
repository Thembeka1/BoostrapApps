import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Image, Nav } from "react-bootstrap";
import CardsComp from "./components/CardsComp";
import Carousel from "react-bootstrap/Carousel";

function App() {
  return (
    <>
      {/* Navbar with Avatar */}
      <Nav
        className=" text-white align-items-center px-3"
        activeKey="/home"
        onSelect={(selectedKey) => alert(`selected ${selectedKey}`)}
      >
        {/* Avatar on the left */}
        <Nav.Item className=" me-3">
          <Image
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfQCFYxiczNNvV9Ac6SYOyLWlDFjg9Q_F6lQ&s"
            roundedCircle
            width={40}
            height={40}
            alt="avatar"
          />
        </Nav.Item>

        {/* Links */}
        <Nav.Item>
          <Nav.Link href="/home">Home</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="link-1">Features</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="link-2">About</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="disabled" disabled>
          </Nav.Link>
        </Nav.Item>
      </Nav>

      {/* Name on Top */}
      <Container className=" bg-info text-white text-center my-4">
        <h2>Silk and Shine Hairsalon❤️</h2>
        <p>Your hair, your crown — polished to perfection.”</p>
      </Container>

      {/* Carousel Section */}
      <Container className="my-4">
        <Carousel>
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://media.istockphoto.com/id/2150776419/photo/woman-at-the-hair-salon.jpg?b=1&s=612x612&w=0&k=20&c=F_J8kqBg9jVHS2smc4pd4EuL7mpQQ-jq7rXhG9e-p10="
              alt="First slide"
            />
            <Carousel.Caption>
              <h3>Hairwash</h3>
              <p>This is the first carousel slide</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://media.istockphoto.com/id/2172888389/photo/happy-customers-at-the-hair-salon.jpg?b=1&s=612x612&w=0&k=20&c=XxeEXhvMIPws48De1w9gOsF8tDAy-cVYY0GEWhmlYYE="
              alt="Second slide"
            />
            <Carousel.Caption>
              <h3>Relaxing hair</h3>
              <p>This is the second carousel slide</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://media.istockphoto.com/id/2150776295/photo/smiling-woman-using-phone-at-hair-salon.jpg?b=1&s=612x612&w=0&k=20&c=dMmRCcgJcowDIVzq4txZugD33SXzgUiqP4PqaBQlNBI="
              alt="Third slide"
            />
            <Carousel.Caption>
              <h3>Treatment</h3>
              <p>This is the third carousel slide</p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </Container>

      {/* Cards Section */}
      <Container className="my-5">
        <Row className="text-center">
          <CardsComp
            title="HairWash"
            text="PureLuxe Wash“Luxury care in every wash.”AquaSilk“Flowing freshness, silky softness.”GlowRinse“Wash away the dull, reveal the glow.”"
            image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2mte4OYc91W6kkmfdDH6F2AjYql2H2uCrdA&s"
          />
          <CardsComp
            title="Hair Products"
            text="CrownCare“Because your crown deserves the best.”Velvet Strands“Style meets strength.”Radiant Roots“Powerful nourishment from root to tip.”"
            image="data:image/jpeg;base64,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"
          />
          <CardsComp
            title=" Hair Treatment"
            text="Revive & Thrive“Bring damaged hair back to life.”Tress Therapy“Healing strands, restoring confidence.”SilkRenew
“Intensive care for endless shine.”"
            image="data:image/jpeg;base64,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"
          />
        </Row>
      </Container>
    </>
  );
}

export default App;
