import React, { Component } from "react";
import { Container, Navbar } from "react-bootstrap";

export default class Navigation extends Component {
  render() {
    console.log(this.props.user)
    return (
      <Navbar className="bg-primary-subtle">
        <Container>
          <Navbar.Brand
            className="d-flex align-items-center gap-2"
            href="#home"
          >
            <img
              alt=""
              src="/logo.svg"
              width="40"
              height="40"
              className="d-inline-block align-top"
            />{" "}
            <span className="test-dark">User Card</span>
          </Navbar.Brand>
          <Navbar.Collapse className="justify-content-end">
            <Navbar.Text>
              Signed in as: <a href="#login">{this.props.user? this.props.user.name : "?????"}</a>
            </Navbar.Text>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    );
  }
}
