import React, { Component } from "react";

class RegistrationFormClass extends Component {
  constructor() {
    super();
    this.state = { name: "", email: "", password: "" };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${this.state.name}\nEmail: ${this.state.email}`);
  };

  render() {
    return (
      <div>
        <h2>Registration Form (Class Component)</h2>
        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={this.handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={this.handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={this.handleChange}
          />
          <button type="submit">Register</button>
        </form>
      </div>
    );
  }
}

export default RegistrationFormClass;
