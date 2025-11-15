import { Component } from 'react';

// Step 1: Define types for props and state
interface CounterProps {
  // No props in this example
}

interface CounterState {
  count: number;
}

// Step 2: Type the class component
class Counter extends Component<CounterProps, CounterState> {
  // Step 3: Initialise state with type safety
  state: CounterState = {
    count: 0,
  };

  // Step 4: Method to increment the counter
  increment = () => {
    // setState is automatically typed from CounterState
    this.setState({ count: this.state.count + 1 });
  };

  // Step 5: Render method
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// Step 6: Export the component
export default Counter;