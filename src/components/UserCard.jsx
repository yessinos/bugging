import React, { Component } from 'react'
import { Button, Card } from 'react-bootstrap';

export default class UserCard extends Component {
    constructor(props) {
        super(props);
        this.state={
            likes: 0
        }
    }
    //increment 
    increment = () => {
      this.setState({likes: this.state.likes + 1})
    }

  render() {
    const {name, age, isAdmin} = this.props.user;
    return (
      <div className="d-flex justify-content-center py-5">
        <Card border="dark" className="w-50">
          <Card.Header>{name}</Card.Header>
          <Card.Body>
            <Card.Title>Role</Card.Title>
            <Card.Text>{isAdmin ? "Administrator" : "Regular User"}</Card.Text>
            <Card.Title>Age</Card.Title>
            <Card.Text>{age + 1}</Card.Text>
            <Button onClick={this.increment }>Likes: {this.state.likes }</Button>
          </Card.Body>
          <Card.Footer className="text-center">
            &copy; All rights reserved - {this.props.copyrights + 1}
          </Card.Footer>
        </Card>
      </div>
    );
  }
}
