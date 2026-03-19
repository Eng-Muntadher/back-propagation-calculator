# Backpropagation Calculator

_A simple interactive web application to demonstrate the fundamentals of backpropagation in neural networks._

**Live Demo:** https://backprop-playground.vercel.app

---

## Overview

This project is a **university-level academic project** built for an AI & Robotics course. It's used for:

- Forward propagation
- Loss calculation
- Backpropagation (gradient computation)
- Weight updates using gradient descent

The application allows users to manually control inputs, weights, and learning parameters, then observe how the model learns over time.

> Note: This project is intentionally kept simple to focus on **engineering concepts and understanding of backpropagation**.

---

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Recharts

---

## Features

A minimal but effective tool designed for clarity and learning:

- Fully controlled input system (x1, x2, weights, bias, target, learning rate)
- Forward pass computation using a sigmoid activation function
- Loss calculation using Mean Squared Error (MSE)
- Backpropagation with gradient computation
- Real-time weight updates using gradient descent
- Loss visualization over time using a line chart
- Training simulation (single step and multiple steps)
- Reset and example preloading functionality
- Basic input validation for safer interaction
- Error & not-found pages to catch wrong URL's or runtime errors

---

## Main Pages

- **Home**
  - Main calculator interface
  - Inputs, results, and loss graph

- **How to Use**
  - Step-by-step explanation of how to interact with the app
  - Description of inputs and controls

- **Concepts**
  - Simple explanation of:
    - Backpropagation
    - Forward pass
    - Loss function
    - Gradient descent

All pages are designed to be simple, readable, and focused on understanding.

---

## Screenshots

### Main Calculator

![Main](./.github/assets/main.png)

### How to Use Page

![How to Use](./.github/assets/how-to-use.png)

### Concepts Page

![Concepts](./.github/assets/concepts.png)

---

## Running Locally

To run this project locally, follow these steps:

```bash
# 1. Clone the repository
git clone https://github.com/Eng-Muntadher/back-propagation-calculator.git

# 2. Navigate into the project folder
cd back-propagation-calculator

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open in browser at http://localhost:3000

---

## Purpose of This Project

This project was built to demonstrate **core AI concepts**, specifically how backpropagation works in a simplified neural network.

It is not intended to showcase advanced UI/UX or large-scale application architecture.

---

## My Web Development Work

If you are interested in my full web development capabilities, including more complex and production-ready applications, check out my other projects like:

- MAjor Compass: https://my-major-compass.vercel.app
- MA Vault: https://ma-vault.vercel.app/home

These projects better represent my experience with:

- Scalable application architecture
- Advanced UI/UX design
- Performance optimization
- Full-stack development

---

## Author

Computer Engineer & Web Developer
Muntadher Ahmed

- Portfolio: https://muntadher-ahmed.vercel.app
- GitHub: https://github.com/eng-muntadher
- LinkedIn: https://www.linkedin.com/in/muntadher-ahmed-4577b6333
- YouTube: https://youtube.com/@montadherahmed340

---

## License

This project is licensed under the [MIT License](./LICENSE).
